import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

const STORAGE_KEY = 'campus-students';
const EMPTY_FORM = { rollNumber: '', name: '', email: '', branch: '', mobile: '' };
const BRANCHES = ['Computer Science', 'Information Technology', 'Electronics & Communication', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Business Administration', 'Other'];

function readStudents() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function App() {
  const [students, setStudents] = useState(readStudents);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const filteredStudents = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return students;
    return students.filter((student) =>
      [student.rollNumber, student.name, student.email, student.branch, student.mobile]
        .some((value) => value.toLowerCase().includes(normalized))
    );
  }, [students, query]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setNotice('');
  };

  const validate = () => {
    const nextErrors = {};
    const roll = form.rollNumber.trim();
    const name = form.name.trim();
    const mobile = form.mobile.replace(/[\s()-]/g, '');

    if (!roll) nextErrors.rollNumber = 'Enter a roll number.';
    else if (!/^[a-zA-Z0-9/-]{2,20}$/.test(roll)) nextErrors.rollNumber = 'Use 2–20 letters, numbers, / or -.';
    else if (students.some((student) => student.rollNumber.toLowerCase() === roll.toLowerCase())) nextErrors.rollNumber = 'This roll number is already registered.';

    if (!name) nextErrors.name = 'Enter the student’s full name.';
    else if (name.length < 2 || name.length > 60) nextErrors.name = 'Name must be between 2 and 60 characters.';

    if (!form.email.trim()) nextErrors.email = 'Enter an email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.';

    if (!form.branch) nextErrors.branch = 'Choose a branch.';

    if (!mobile) nextErrors.mobile = 'Enter a mobile number.';
    else if (!/^\+?[0-9]{10,15}$/.test(mobile)) nextErrors.mobile = 'Enter 10–15 digits, optionally starting with +.';

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setNotice('Please check the highlighted fields and try again.');
      return;
    }

    const student = {
      ...form,
      rollNumber: form.rollNumber.trim(),
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      mobile: form.mobile.trim(),
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    };
    setStudents((current) => [student, ...current]);
    setForm(EMPTY_FORM);
    setErrors({});
    setNotice(`${student.name} was registered successfully.`);
  };

  const removeStudent = (student) => {
    setStudents((current) => current.filter((entry) => entry.id !== student.id));
    setNotice(`${student.name} was removed from the list.`);
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Campus Desk home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>campus<span className="brand-light">desk</span></span>
        </a>
        <div className="topbar-right"><span className="live-dot" /> Student services <span className="topbar-divider">/</span> Registration</div>
      </header>

      <section className="page-heading" id="home">
        <div>
          <div className="eyebrow"><span /> STUDENT SERVICES</div>
          <h1>Student registration</h1>
          <p>Bring your campus community together. Add a student to your roster.</p>
        </div>
        <div className="academic-chip"><span className="chip-icon">✳</span><span><strong>Academic year</strong><small>2025 — 2026</small></span></div>
      </section>

      <section className="dashboard" aria-label="Student registration dashboard">
        <aside className="form-card">
          <div className="card-heading">
            <div className="heading-icon" aria-hidden="true">＋</div>
            <div><h2>Student details</h2><p>Enter the information below to register.</p></div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field field-full">
                <label htmlFor="rollNumber">Roll number <span className="required">*</span></label>
                <input id="rollNumber" name="rollNumber" value={form.rollNumber} onChange={updateField} placeholder="e.g. CS2025-014" autoComplete="off" aria-invalid={Boolean(errors.rollNumber)} aria-describedby={errors.rollNumber ? 'rollNumber-error' : 'rollNumber-hint'} />
                <small className={errors.rollNumber ? 'field-error' : 'field-hint'} id={errors.rollNumber ? 'rollNumber-error' : 'rollNumber-hint'}>{errors.rollNumber || 'Unique identifier assigned by the institution'}</small>
              </div>
              <div className="field field-full">
                <label htmlFor="name">Full name <span className="required">*</span></label>
                <input id="name" name="name" value={form.name} onChange={updateField} placeholder="e.g. Jordan Lee" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
                {errors.name && <small className="field-error" id="name-error">{errors.name}</small>}
              </div>
              <div className="field field-full">
                <label htmlFor="email">Email address <span className="required">*</span></label>
                <div className="input-with-icon"><span aria-hidden="true">✉</span><input id="email" name="email" type="email" value={form.email} onChange={updateField} placeholder="student@university.edu" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} /></div>
                {errors.email && <small className="field-error" id="email-error">{errors.email}</small>}
              </div>
              <div className="field field-full">
                <label htmlFor="branch">Branch / department <span className="required">*</span></label>
                <select id="branch" name="branch" value={form.branch} onChange={updateField} aria-invalid={Boolean(errors.branch)} aria-describedby={errors.branch ? 'branch-error' : undefined}>
                  <option value="">Select a branch</option>
                  {BRANCHES.map((branch) => <option key={branch} value={branch}>{branch}</option>)}
                </select>
                {errors.branch && <small className="field-error" id="branch-error">{errors.branch}</small>}
              </div>
              <div className="field field-full">
                <label htmlFor="mobile">Mobile number <span className="required">*</span></label>
                <div className="input-with-icon"><span className="phone-icon" aria-hidden="true">⌕</span><input id="mobile" name="mobile" type="tel" value={form.mobile} onChange={updateField} placeholder="+1 (555) 000-0000" autoComplete="tel" aria-invalid={Boolean(errors.mobile)} aria-describedby={errors.mobile ? 'mobile-error' : 'mobile-hint'} /></div>
                <small className={errors.mobile ? 'field-error' : 'field-hint'} id={errors.mobile ? 'mobile-error' : 'mobile-hint'}>{errors.mobile || 'Include country code if applicable'}</small>
              </div>
            </div>
            {notice && <p className={`form-notice ${Object.keys(errors).length ? 'notice-error' : 'notice-success'}`} role="status">{notice}</p>}
            <button className="submit-button" type="submit"><span>Register student</span><span aria-hidden="true">↗</span></button>
            <p className="privacy-note"><span aria-hidden="true">▣</span> Student information is stored securely on this device.</p>
          </form>
        </aside>

        <section className="roster-card" aria-labelledby="roster-title">
          <div className="roster-header">
            <div><div className="roster-title-row"><h2 id="roster-title">Student roster</h2><span className="count-badge">{students.length}</span></div><p>Your registered students, all in one place.</p></div>
            <div className="avatar-stack" aria-label={`${students.length} students registered`}><span>✦</span><span>✧</span><span className="stack-count">{students.length}</span></div>
          </div>
          <div className="roster-tools">
            <label className="search-box"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search students..." aria-label="Search students" /></label>
            <span className="sort-label"><span className="sort-icon">↕</span> Recently added</span>
          </div>

          {filteredStudents.length ? (
            <div className="table-wrap">
              <table>
                <thead><tr><th>STUDENT</th><th>ROLL NO.</th><th>BRANCH</th><th>CONTACT</th><th><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>{filteredStudents.map((student, index) => (
                  <tr key={student.id}>
                    <td><div className="student-cell"><span className={`student-avatar avatar-${index % 5}`}>{student.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}</span><span className="student-name-wrap"><strong>{student.name}</strong><small>{student.email}</small></span></div></td>
                    <td><span className="roll-pill">{student.rollNumber}</span></td>
                    <td><span className="branch-label">{student.branch}</span></td>
                    <td><span className="mobile-label">{student.mobile}</span></td>
                    <td><button className="delete-button" type="button" onClick={() => removeStudent(student)} aria-label={`Remove ${student.name}`}>×</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-illustration" aria-hidden="true"><div className="empty-sheet"><span /><span /><span /></div><div className="empty-spark">✦</div></div>
              <h3>{query ? 'No matching students' : 'Your roster is ready'}</h3>
              <p>{query ? 'Try another name, roll number, email or branch.' : 'Once you register a student, they’ll show up here. Your next great class starts with one.'}</p>
              {!query && <span className="empty-tip"><span>↖</span> Start with the form on the left</span>}
            </div>
          )}
          <div className="roster-footer"><span><span className="footer-status" /> {students.length} {students.length === 1 ? 'student' : 'students'} registered</span><span>LOCAL ROSTER <span className="lock-icon">▣</span></span></div>
        </section>
      </section>
      <footer className="page-footer"><span>© 2025 Campus Desk</span><span>Made for better campus communities <span className="footer-heart">♥</span></span></footer>
    </main>
  );
}

export default App;
