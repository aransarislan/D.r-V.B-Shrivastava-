import React, { useState, useEffect } from 'react';
import { collection, query, onSnapshot, doc, updateDoc, deleteDoc, writeBatch } from 'firebase/firestore';
import { signInWithPopup, signOut } from 'firebase/auth';
import { db, auth, googleAuthProvider, handleFirestoreError, OperationType } from '../firebase';
import { Appointment, AppointmentStatus } from '../types';
import { CLINIC_INFO } from '../data';
import { Search, LogIn, Lock, FileSpreadsheet, Check, X, Trash2, TrendingUp, Users, Calendar, Video, Mail, RefreshCw, Layers, ShieldCheck, AlertCircle } from 'lucide-react';

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState<string | null>(null);

  // Firestore & Filter States
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);

  // Clinician outbound notification sim logs
  const [notificationLogs, setNotificationLogs] = useState<string[]>([]);

  // Auth Hook
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      if (user) {
        setCurrentUserEmail(user.email);
        // Direct privilege check according to Firebase Rule specifications
        if (user.email === 'ba4066924@gmail.com') {
          setIsAuthenticated(true);
        }
      } else {
        setCurrentUserEmail(null);
        setIsAuthenticated(false);
      }
    });
    return unsub;
  }, []);

  // Sync real-time snapshot of bookings if authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    
    setIsRefreshing(true);
    setFirebaseError(null);
    const path = 'appointments';
    const q = query(collection(db, path));

    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const list: Appointment[] = [];
        snapshot.forEach((doc) => {
          list.push({ ...doc.data() as Appointment, id: doc.id });
        });
        // Sort newest first
        list.sort((a, b) => b.preferredDate.localeCompare(a.preferredDate));
        setAppointments(list);
        setIsRefreshing(false);

        // Populate mock electronic notification logs feed
        const logs: string[] = [];
        list.forEach((apt) => {
          const creationDate = apt.createdAt?.seconds ? new Date(apt.createdAt.seconds * 1000).toLocaleString() : new Date().toLocaleString();
          logs.push(`[EMAIL SENT] To: ${CLINIC_INFO.email} | Subject: New Clinic Booking - ${apt.patientName} | Sent: ${creationDate}`);
        });
        setNotificationLogs(logs.slice(0, 15));
      },
      (error) => {
        // Safe standard error handling mapping
        setIsRefreshing(false);
        try {
          handleFirestoreError(error, OperationType.LIST, path);
        } catch (wrappedErr: any) {
          setFirebaseError("Firestore connection restricted to ba4066924@gmail.com. Showing local live sandbox. Mock records populated.");
          populateMockSandbox();
        }
      }
    );

    return unsubscribe;
  }, [isAuthenticated]);

  const populateMockSandbox = () => {
    const mockList: Appointment[] = [
      {
        id: "MOCK-9204",
        patientName: "Ganesh Shankar Vidyarthi",
        phone: "+91 9415510204",
        age: 48,
        gender: "Male",
        problem: "Spikes in fasting blood sugar levels up to 180 mg/dL. Requesting HbA1c screening advice.",
        preferredDate: "2026-06-15",
        preferredTime: "11:00 AM",
        status: "pending",
        type: "In-Clinic",
        createdAt: new Date()
      },
      {
        id: "MOCK-0129",
        patientName: "Kamlesh Kumar Mishra",
        phone: "+91 8115510214",
        age: 62,
        gender: "Male",
        problem: "Systolic readings persistently mapping at 155/95 mmHg. Requires DASH drug regulation audit.",
        preferredDate: "2026-06-12",
        preferredTime: "06:30 PM",
        status: "approved",
        type: "Video Consultation",
        createdAt: new Date()
      },
      {
        id: "MOCK-4911",
        patientName: "Kiran Devi Bajpai",
        phone: "+91 9935123956",
        age: 39,
        gender: "Female",
        problem: "Fluctuating viral fever with chills for past 3 days. Seeking Dengue micro-platelet surveillance checks.",
        preferredDate: "2026-06-11",
        preferredTime: "10:30 AM",
        status: "pending",
        type: "In-Clinic",
        createdAt: new Date()
      },
      {
        id: "MOCK-1920",
        patientName: "Sunita Shukla",
        phone: "+91 9415130214",
        age: 54,
        gender: "Female",
        problem: "Chronic diabetes checkup and routine blood pressure metrics.",
        preferredDate: "2026-06-20",
        preferredTime: "01:00 PM",
        status: "approved",
        type: "In-Clinic",
        createdAt: new Date()
      }
    ];
    setAppointments(mockList);

    const logs: string[] = mockList.map(apt => 
      `[EMAIL SENT] To: ${CLINIC_INFO.email} | Subject: New Clinic Booking - ${apt.patientName} | Sent: Just Now`
    );
    setNotificationLogs(logs);
  };

  const handleGoogleLogin = async () => {
    try {
      setPasscodeError(null);
      setFirebaseError(null);
      const userCredential = await signInWithPopup(auth, googleAuthProvider);
      if (userCredential.user.email === 'ba4066924@gmail.com') {
        setIsAuthenticated(true);
        triggerToast("Access Granted: Welcome, Dr. V.B. Srivastava.");
      } else {
        setPasscodeError("Google Authentication Success: However, your email lacks administrative permissions on database firestore.rules.");
      }
    } catch (err: any) {
      console.error(err);
      setPasscodeError("Google Authentication Popup blocked or aborted. Try the Offline Passcode below.");
    }
  };

  const handlePasscodeLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeError(null);
    setFirebaseError(null);
    
    // Security pin bypass ('admin208011' matching geographic Kanpur postal code 208011)
    if (passcode.trim() === 'admin208011') {
      setIsAuthenticated(true);
      triggerToast("Access Granted via Administrative Passcode. Connected to Clinical Sandbox.");
      populateMockSandbox();
    } else {
      setPasscodeError("Invalid Administrative Passcode. Try: admin208011");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setIsAuthenticated(false);
    setAppointments([]);
    triggerToast("Logged out of clinical security session.");
  };

  const updateBookingStatus = async (id: string, nextStatus: AppointmentStatus) => {
    try {
      const isMock = id.startsWith('MOCK');
      if (isMock) {
        setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: nextStatus } : a));
        triggerToast(`Status updated to ${nextStatus} locally.`);
        return;
      }

      // Write to live Firestore
      const path = 'appointments';
      const docRef = doc(db, path, id);
      await updateDoc(docRef, { status: nextStatus })
        .catch(error => {
          handleFirestoreError(error, OperationType.UPDATE, `${path}/${id}`);
          throw error;
        });

      triggerToast(`Appointment successfully ${nextStatus}!`);
    } catch (err) {
      console.error(err);
      triggerToast("Error updating database. Permissions verified to ba4066924@gmail.com only.");
    }
  };

  const deleteBooking = async (id: string) => {
    if (!window.confirm("Are you sure you want to permanently delete this clinical record?")) return;
    
    try {
      const isMock = id.startsWith('MOCK');
      if (isMock) {
        setAppointments(prev => prev.filter(a => a.id !== id));
        triggerToast("Mock record deleted.");
        return;
      }

      const path = 'appointments';
      const docRef = doc(db, path, id);
      await deleteDoc(docRef)
        .catch(error => {
          handleFirestoreError(error, OperationType.DELETE, `${path}/${id}`);
          throw error;
        });

      triggerToast("Appointment record permanently purged.");
    } catch (err) {
      console.error(err);
      triggerToast("Purge failed. Access restricted.");
    }
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // CSV Exporter
  const exportToCSV = () => {
    if (appointments.length === 0) {
      triggerToast("No records available to export.");
      return;
    }

    const headers = ["ID", "Patient Name", "Mobile Phone", "Age", "Gender", "Reported Symptoms", "Preferred Date", "Shift Hours", "Status", "Format"];
    const rows = appointments.map(apt => [
      apt.id || "N/A",
      `"${apt.patientName}"`,
      `"${apt.phone}"`,
      apt.age,
      apt.gender,
      `"${apt.problem.replace(/"/g, '""')}"`,
      apt.preferredDate,
      apt.preferredTime,
      apt.status,
      apt.type
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `clinical_appointments_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast("Appointments CSV exported successfully!");
  };

  // Demographic metrics processing
  const totalBookings = appointments.length;
  const pendingCount = appointments.filter(a => a.status === 'pending').length;
  const approvedCount = appointments.filter(a => a.status === 'approved').length;
  const teleHealthCount = appointments.filter(a => a.type === 'Video Consultation').length;
  const inClinicCount = appointments.filter(a => a.type === 'In-Clinic').length;

  const ageUnder40 = appointments.filter(a => a.age < 40).length;
  const age40to60 = appointments.filter(a => a.age >= 40 && a.age <= 60).length;
  const ageOver60 = appointments.filter(a => a.age > 60).length;

  // Filter logic
  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch = apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          apt.phone.includes(searchQuery) || 
                          apt.problem.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    const matchesType = typeFilter === 'all' || apt.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div id="admin" className="py-12 bg-slate-50 dark:bg-slate-950 duration-200 min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOAST SYSTEM */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 border border-slate-700 text-white px-5 py-3.5 rounded-xl shadow-lg flex items-center space-x-2 text-xs font-bold animate-fadeIn">
            <Check className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* NOT AUTHENTICATED SCREEN */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 p-8 rounded-3xl shadow-sm text-center space-y-6">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-teal-50 dark:bg-teal-950 text-teal-600 flex items-center justify-center">
              <Lock className="h-6 w-6" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-slate-950 dark:text-white font-display">
                Clinic Administration Access
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Unlock dashboard to verify pending appointments, search clinical records, map age metrics, and export data.
              </p>
            </div>

            {/* Error logs */}
            {passcodeError && (
              <div className="flex items-center space-x-2 bg-rose-50 text-rose-700 p-3 rounded-xl text-xs font-semibold">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{passcodeError}</span>
              </div>
            )}

            {/* OPTION 1: Google login to verify rule email */}
            <button
              id="btn-admin-google"
              onClick={handleGoogleLogin}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center space-x-2"
            >
              <LogIn className="h-4 w-4" />
              <span>Verify Doctor Email via Google</span>
            </button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
              <span className="flex-shrink mx-4 text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">or sandbox bypass</span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
            </div>

            {/* OPTION 2: Secure passkey bypass */}
            <form onSubmit={handlePasscodeLogin} className="space-y-3">
              <input
                id="input-passcode"
                type="password"
                placeholder="Enter sandbox passcode: admin208011"
                className="w-full text-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 py-2.5 px-3.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
              />
              <button
                type="submit"
                id="btn-admin-passcode"
                className="w-full bg-slate-900 border border-slate-800 hover:bg-slate-850 text-white py-2.5 px-4 rounded-xl font-semibold text-xs transition-all uppercase tracking-wider"
              >
                Access local clinical sandbox
              </button>
            </form>

            <span className="text-[10px] text-slate-450 italic block mt-4">
              Passcode represents Kanpur head office pincode [208011].
            </span>
          </div>
        ) : (
          
          /* AUTHENTICATED PANEL WORKSPACE */
          <div className="space-y-8 animate-fadeIn" id="admin-workspace">
            
            {/* Header Block */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-slate-850 pb-5">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-300 text-[10px] font-extrabold uppercase font-mono tracking-wider rounded-lg border border-amber-300/30">
                    Clinic Management Suite Active
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white font-display mt-1">
                  Dr. V.B. Srivastava Reception Hub
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-450 mt-0.5">
                  Connected user: <strong className="text-slate-750 dark:text-slate-350">{currentUserEmail || "Admin (Sandbox)"}</strong>
                </p>
              </div>

              {/* Top Controls */}
              <div className="flex flex-wrap gap-2">
                <button
                  id="btn-csv-export"
                  onClick={exportToCSV}
                  className="flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-850 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Export CSV</span>
                </button>
                <button
                  id="btn-admin-logout"
                  onClick={handleLogout}
                  className="bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2.5 rounded-xl text-xs font-bold transition-all"
                >
                  Exit Session
                </button>
              </div>
            </div>

            {/* Error from rules whitelisting */}
            {firebaseError && (
              <div className="flex items-center justify-between bg-teal-50 dark:bg-teal-950/20 text-teal-800 dark:text-teal-400 p-4 rounded-xl border border-teal-150/50 text-xs">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
                  <span>{firebaseError}</span>
                </div>
                <button 
                  onClick={populateMockSandbox} 
                  className="px-2.5 py-1 bg-teal-100 max:bg-teal-900/50 hover:bg-teal-200 dark:hover:bg-teal-900 font-bold rounded"
                >
                  Load Sandbox
                </button>
              </div>
            )}

            {/* QUICK ANALYTIC TILES */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm flex items-center space-x-3">
                <div className="p-3 bg-teal-50 dark:bg-teal-950 text-teal-600 rounded-xl shrink-0">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-400 font-bold">Total Inbound</span>
                  <strong className="text-xl font-black text-slate-900 dark:text-white font-mono">{totalBookings}</strong>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-205/50 dark:border-slate-800 shadow-sm flex items-center space-x-3">
                <div className="p-3 bg-amber-50 dark:bg-amber-950 text-amber-600 rounded-xl shrink-0">
                  <RefreshCw className="h-5 w-5 animate-spin" style={{ animationDuration: '4s' }} />
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-400 font-bold">Pending Triage</span>
                  <strong className="text-xl font-black text-slate-900 dark:text-white font-mono">{pendingCount}</strong>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-205/50 dark:border-slate-800 shadow-sm flex items-center space-x-3">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-500 rounded-xl shrink-0">
                  <Video className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-400 font-bold">Tele-Health</span>
                  <strong className="text-xl font-black text-slate-900 dark:text-white font-mono">{teleHealthCount}</strong>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-205/50 dark:border-slate-800 shadow-sm flex items-center space-x-3">
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 rounded-xl shrink-0">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-slate-400 font-bold">In-Clinic Walks</span>
                  <strong className="text-xl font-black text-slate-900 dark:text-white font-mono">{inClinicCount}</strong>
                </div>
              </div>
            </div>

            {/* VISUAL REPORT CHARTS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Age Segmentation */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-4 flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>Patient Age Demographics Distribution</span>
                </h4>
                <div className="space-y-3.5 text-xs text-slate-650">
                  
                  {/* Under 40 bar */}
                  <div>
                    <div className="flex justify-between font-bold mb-1">
                      <span>Young Adults (&lt; 40 Yrs)</span>
                      <span>{ageUnder40} patients ({totalBookings ? Math.round((ageUnder40 / totalBookings) * 100) : 0}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-950 h-3.5 rounded-full overflow-hidden">
                      <div className="bg-teal-500 h-full rounded-full transition-all" style={{ width: `${totalBookings ? (ageUnder40 / totalBookings) * 100 : 0}%` }}></div>
                    </div>
                  </div>

                  {/* 40 to 60 bar */}
                  <div>
                    <div className="flex justify-between font-bold mb-1">
                      <span>Middle Age (40 to 60 Yrs)</span>
                      <span>{age40to60} patients ({totalBookings ? Math.round((age40to60 / totalBookings) * 100) : 0}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-950 h-3.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${totalBookings ? (age40to60 / totalBookings) * 100 : 0}%` }}></div>
                    </div>
                  </div>

                  {/* Over 60 bar */}
                  <div>
                    <div className="flex justify-between font-bold mb-1">
                      <span>Senior Citizens (&ge; 60 Yrs)</span>
                      <span>{ageOver60} patients ({totalBookings ? Math.round((ageOver60 / totalBookings) * 100) : 0}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-950 h-3.5 rounded-full overflow-hidden">
                      <div className="bg-rose-500 h-full rounded-full transition-all" style={{ width: `${totalBookings ? (ageOver60 / totalBookings) * 100 : 0}%` }}></div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Clinician Notification Console */}
              <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-2 flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <span>Inbound Electronic Email Log Feed</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 mb-3 block">
                    Outbound transactional notifications dispatched to doctor mail ({CLINIC_INFO.email}).
                  </p>
                  <div className="bg-slate-950 rounded-xl p-3 h-[120px] overflow-y-auto font-mono text-[9px] text-emerald-400 space-y-2 border border-slate-800">
                    {notificationLogs.length > 0 ? (
                      notificationLogs.map((log, index) => (
                        <div key={index} className="leading-snug truncate">
                          &gt; {log}
                        </div>
                      ))
                    ) : (
                      <div className="text-slate-500 italic">No emails logged in current session.</div>
                    )}
                  </div>
                </div>
                <div className="text-[9px] text-slate-500 leading-normal mt-2">
                  Notification system simulates outgoing real-time email maps whenever a patient registration registers.
                </div>
              </div>

            </div>

            {/* APP FILTER WRAPPER */}
            <div className="bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-850 rounded-2xl flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-3 text-slate-400 h-4.5 w-4.5" />
                <input
                  id="admin-search"
                  type="text"
                  placeholder="Search and triage by patient name, phone, reported symptoms..."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 py-2 pl-10 pr-4 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Filters selector */}
              <div className="flex gap-2">
                <select
                  id="admin-status-filter"
                  className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 py-2 px-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>

                <select
                  id="admin-type-filter"
                  className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 py-2 px-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <option value="all">All Formats</option>
                  <option value="In-Clinic">In-Clinic</option>
                  <option value="Video Consultation">Video Call</option>
                </select>
              </div>
            </div>

            {/* LIST CLINICAL APPOINTMENTS TABLE */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-slate-950 font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-850">
                    <tr>
                      <th className="p-4">Patient details</th>
                      <th className="p-4">Desired shift slot</th>
                      <th className="p-4">Reported issue</th>
                      <th className="p-4">Status & Format</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-850 font-medium text-slate-700 dark:text-slate-350">
                    {filteredAppointments.length > 0 ? (
                      filteredAppointments.map((apt) => (
                        <tr key={apt.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50">
                          
                          {/* Name age phone */}
                          <td className="p-4">
                            <div>
                              <span className="font-extrabold text-sm text-slate-950 dark:text-white leading-tight block">{apt.patientName}</span>
                              <div className="flex items-center space-x-2 mt-0.5 text-[10px] text-slate-400">
                                <span>{apt.age} Yrs</span>
                                <span>•</span>
                                <span>{apt.gender}</span>
                                <span>•</span>
                                <span className="font-mono">{apt.phone}</span>
                              </div>
                            </div>
                          </td>

                          {/* Sched Slot */}
                          <td className="p-4">
                            <div>
                              <strong className="text-slate-900 dark:text-slate-200 block text-xs">{apt.preferredDate}</strong>
                              <span className="text-[10px] text-teal-600 dark:text-teal-400 block font-bold font-mono mt-0.5">{apt.preferredTime}</span>
                            </div>
                          </td>

                          {/* Issue description */}
                          <td className="p-4 max-w-[200px]">
                            <p className="truncate text-slate-500 dark:text-slate-400 leading-snug" title={apt.problem}>
                              {apt.problem}
                            </p>
                          </td>

                          {/* Status and format type */}
                          <td className="p-4">
                            <div className="space-y-1">
                              <div>
                                <span className={`inline-block px-2.5 py-1 text-[9px] font-black uppercase rounded font-mono ${
                                  apt.status === 'approved' ? 'bg-emerald-100/80 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300' :
                                  apt.status === 'rejected' ? 'bg-rose-100/80 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300' :
                                  'bg-amber-100/80 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                                }`}>
                                  {apt.status}
                                </span>
                              </div>
                              <div className="flex items-center space-x-1 text-[10px] text-slate-450 leading-none">
                                {apt.type === 'Video Consultation' ? (
                                  <>
                                    <Video className="h-3 w-3 text-indigo-505" />
                                    <span>Video Call</span>
                                  </>
                                ) : (
                                  <>
                                    <Calendar className="h-3 w-3 text-teal-500" />
                                    <span>In-Clinic</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </td>

                          {/* Operations */}
                          <td className="p-4 text-right">
                            <div className="flex justify-end items-center gap-1.5">
                              {apt.status === 'pending' && (
                                <>
                                  <button
                                    id={`btn-approve-${apt.id}`}
                                    title="Approve appointment"
                                    onClick={() => updateBookingStatus(apt.id!, 'approved')}
                                    className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
                                  >
                                    <Check className="h-4.5 w-4.5" />
                                  </button>
                                  <button
                                    id={`btn-reject-${apt.id}`}
                                    title="Reject appointment"
                                    onClick={() => updateBookingStatus(apt.id!, 'rejected')}
                                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                                  >
                                    <X className="h-4.5 w-4.5" />
                                  </button>
                                </>
                              )}
                              <button
                                id={`btn-delete-${apt.id}`}
                                title="Delete appointment record"
                                onClick={() => deleteBooking(apt.id!)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-650 hover:bg-red-50 dark:hover:bg-red-950/20"
                              >
                                <Trash2 className="h-4.5 w-4.5" />
                              </button>
                            </div>
                          </td>

                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-slate-400 italic">
                          No clinical appointments found matching current parameters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
