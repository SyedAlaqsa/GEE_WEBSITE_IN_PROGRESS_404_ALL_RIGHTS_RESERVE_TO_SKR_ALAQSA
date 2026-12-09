import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/11.3.1/firebase-auth.js';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'https://www.gstatic.com/firebasejs/11.3.1/firebase-firestore.js';

export const FIREBASE_CONFIG = {
  projectId: 'gen-lang-client-0505579899',
  appId: '1:537736797526:web:7bbf7f691ce412fb6c4af7',
  apiKey: 'AIzaSyABolTGfIAgw2N7J6LzpdpTEASEdtUQBL4',
  authDomain: 'gen-lang-client-0505579899.firebaseapp.com',
  firestoreDatabaseId: 'ai-studio-ed2d83f5-3e28-4c70-bcc7-6472c041b098',
  storageBucket: 'gen-lang-client-0505579899.firebasestorage.app',
  messagingSenderId: '537736797526',
};

const app = initializeApp(FIREBASE_CONFIG);
export const db = getFirestore(app, FIREBASE_CONFIG.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleAuthProvider = new GoogleAuthProvider();
googleAuthProvider.setCustomParameters({ prompt: 'select_account' });

export const CONSULTATION_EMAIL = 'info.globaleduexp@gmail.com';
export const AUTHORIZED_ADMIN_EMAILS = [
  'azfar.mazumder@gmail.com',
  'info.globaleduexp@gmail.com',
];

export const STUDY_DESTINATIONS = [
  'Malaysia',
  'Europe (Germany / EU)',
  'United Kingdom',
  'East Asia (Japan / South Korea)',
  'Canada / USA / Australia',
  'Rest of the World',
  'Undecided / Need Guidance',
];

export const DEGREE_LEVELS = ['Foundation', 'Diploma', 'Undergraduate', 'Masters'];

export const CONSULTATION_STATUSES = [
  'pending',
  'scheduled',
  'completed',
  'archived',
  'New',
  'Contacted',
  'Application Submitted',
  'Visa Approved',
];

export const COUNSELING_TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM',
];

const UNSAFE_CHARS = /[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g;
const SCRIPT_PATTERN = /(?:<\s*\/?\s*script|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|on(?:error|load|click|mouseover|focus)\s*=)/i;
const DATE_TIME_REGEX = /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[0-2])\/(\d{4}),\s*(0?[1-9]|1[0-2]):([0-5][0-9])\s*(AM|PM)$/i;
const FIRESTORE_ID_REGEX = /^[a-zA-Z0-9_-]{4,128}$/;

export function sanitizeInput(val) {
  return String(val ?? '')
    .replace(UNSAFE_CHARS, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripHeaderBreaks(val) {
  return String(val ?? '')
    .replace(/[\r\n\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]+/g, ' ')
    .replace(/[<>]/g, '')
    .trim();
}

export function sanitizeCsvCell(value) {
  const raw = String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/\r?\n/g, ' ');
  const neutralized = /^[=+\-@\t\r]/.test(raw.trimStart()) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function isValidCalendarDate(day, month, year) {
  if (month < 1 || month > 12 || day < 1 || year < 1900 || year > 2100) return false;
  const dt = new Date(year, month - 1, day);
  return dt.getFullYear() === year && dt.getMonth() === month - 1 && dt.getDate() === day;
}

export function normalizePreferredDateTime(raw) {
  const cleaned = sanitizeInput(raw);
  const match = cleaned.match(DATE_TIME_REGEX);
  if (!match) return cleaned;
  const [, d, m, y, hh, mm, ampm] = match;
  return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}, ${hh.padStart(2, '0')}:${mm} ${ampm.toUpperCase()}`;
}

export function extractIsoDateFromPreferred(preferredDateTime) {
  const match = String(preferredDateTime || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!match) return '';
  const [, d, m, y] = match;
  if (!isValidCalendarDate(Number(d), Number(m), Number(y))) return '';
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

export function extractTimeFromPreferred(preferredDateTime) {
  const match = String(preferredDateTime || '').match(/,\s*(0?[1-9]|1[0-2]):([0-5][0-9])\s*(AM|PM)$/i);
  if (!match) return '';
  const [, hh, mm, ampm] = match;
  return `${hh.padStart(2, '0')}:${mm} ${ampm.toUpperCase()}`;
}

export function formatIsoDateToSlash(isoDate) {
  const match = String(isoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return '';
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export function combinePreferredDateAndTime(dateSlash, time12h) {
  const now = new Date();
  const fallback = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
  return `${dateSlash || fallback}, ${time12h || '12:00 PM'}`;
}

export function validateConsultationForm(raw) {
  const errors = {};
  const data = {
    fullName: sanitizeInput(raw.fullName),
    email: sanitizeInput(raw.email),
    phone: sanitizeInput(raw.phone),
    destination: sanitizeInput(raw.destination),
    degreeLevel: sanitizeInput(raw.degreeLevel),
    preferredDateTime: normalizePreferredDateTime(raw.preferredDateTime),
    message: sanitizeInput(raw.message || ''),
  };

  if (data.fullName.length < 2 || data.fullName.length > 100 || SCRIPT_PATTERN.test(data.fullName)) {
    errors.fullName = 'Please enter your full name (2–100 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 120) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!/^\+?[0-9\s\-()]{7,30}$/.test(data.phone)) {
    errors.phone = 'Please enter a valid phone or WhatsApp number with country code.';
  }
  if (!STUDY_DESTINATIONS.includes(data.destination)) {
    errors.destination = 'Please select a preferred study destination.';
  }
  if (!DEGREE_LEVELS.includes(data.degreeLevel)) {
    errors.degreeLevel = 'Please select your desired degree level.';
  }
  const dtMatch = data.preferredDateTime.match(DATE_TIME_REGEX);
  if (!dtMatch || !isValidCalendarDate(Number(dtMatch[1]), Number(dtMatch[2]), Number(dtMatch[3]))) {
    errors.preferredDateTime = 'Use Date, Time format — Example: 01/01/2026, 12:00 PM';
  }
  if (data.message.length > 1500 || SCRIPT_PATTERN.test(data.message)) {
    errors.message = 'Message must be under 1,500 characters without unsafe markup.';
  }

  return { ok: Object.keys(errors).length === 0, errors, data };
}

let lastSubmissionAt = 0;

export async function submitConsultation(values, { honeypot = '' } = {}) {
  if (honeypot && honeypot.trim().length > 0) {
    return { id: 'FILTERED', emailSent: false };
  }
  const now = Date.now();
  if (now - lastSubmissionAt < 5000) {
    throw new Error('Please wait a few seconds before submitting another request.');
  }

  const checked = validateConsultationForm(values);
  if (!checked.ok) {
    throw new Error('Please correct the highlighted fields.');
  }

  const docRef = doc(collection(db, 'consultations'));
  await setDoc(docRef, {
    ...checked.data,
    status: 'pending',
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  lastSubmissionAt = Date.now();

  let emailSent = false;
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONSULTATION_EMAIL)}`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        _subject: stripHeaderBreaks(`New Consultation Booking: ${checked.data.fullName} (${checked.data.destination})`).slice(0, 180),
        _replyto: stripHeaderBreaks(checked.data.email).slice(0, 120),
        referenceId: docRef.id,
        ...checked.data,
      }),
    });
    emailSent = res.ok;
  } catch {
    // Firestore persistence already succeeded
  }

  return { id: docRef.id, emailSent };
}

export async function submitPartnerInquiry(values, { honeypot = '' } = {}) {
  if (honeypot && honeypot.trim().length > 0) return { id: 'FILTERED' };

  const clean = {
    organizationName: sanitizeInput(values.organizationName).slice(0, 120),
    contactName: sanitizeInput(values.contactName).slice(0, 100),
    email: sanitizeInput(values.email).slice(0, 120),
    phone: sanitizeInput(values.phone).slice(0, 30),
    country: sanitizeInput(values.country).slice(0, 80),
    partnerType: sanitizeInput(values.partnerType),
    estimatedAnnualStudents: sanitizeInput(values.estimatedAnnualStudents).slice(0, 40),
    message: sanitizeInput(values.message || '').slice(0, 1500),
  };

  if (clean.organizationName.length < 2 || clean.contactName.length < 2) {
    throw new Error('Organization and contact name are required.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    throw new Error('Valid business email is required.');
  }
  if (!/^\+?[0-9\s\-()]{7,30}$/.test(clean.phone)) {
    throw new Error('Valid phone or WhatsApp number is required.');
  }

  const docRef = doc(collection(db, 'partnerInquiries'));
  await setDoc(docRef, {
    ...clean,
    status: 'new',
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return { id: docRef.id };
}

export function isAuthorizedAdminEmail(email) {
  if (!email) return false;
  return AUTHORIZED_ADMIN_EMAILS.includes(String(email).trim().toLowerCase());
}

export async function checkAdminRole(user) {
  if (!user || !user.emailVerified) return false;
  if (isAuthorizedAdminEmail(user.email)) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function subscribeConsultations(onData, onError) {
  const q = query(collection(db, 'consultations'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const records = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          fullName: String(d.fullName ?? ''),
          email: String(d.email ?? ''),
          phone: String(d.phone ?? ''),
          destination: String(d.destination ?? ''),
          degreeLevel: String(d.degreeLevel ?? ''),
          preferredDateTime: String(d.preferredDateTime ?? ''),
          message: String(d.message ?? ''),
          status: String(d.status ?? 'pending'),
          adminNotes: String(d.adminNotes ?? ''),
          createdAt: d.createdAt instanceof Timestamp ? d.createdAt.toDate() : null,
          updatedAt: d.updatedAt instanceof Timestamp ? d.updatedAt.toDate() : null,
        };
      });
      onData(records);
    },
    (err) => onError(err)
  );
}

export async function updateConsultationRecord(id, status, adminNotes) {
  if (!FIRESTORE_ID_REGEX.test(id)) throw new Error('Invalid booking ID.');
  if (!CONSULTATION_STATUSES.includes(status)) throw new Error('Invalid status.');
  await updateDoc(doc(db, 'consultations', id), {
    status,
    adminNotes: sanitizeInput(adminNotes).slice(0, 1000),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteConsultationRecord(id) {
  if (!FIRESTORE_ID_REGEX.test(id)) throw new Error('Invalid booking ID.');
  await deleteDoc(doc(db, 'consultations', id));
}

export {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
};