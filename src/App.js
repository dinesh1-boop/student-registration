import { useState } from 'react';

const empty = { roll: '', name: '', email: '', branch: '', mobile: '' };

export default function App() {
  const [form, setForm] = useState(empty);
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submit = (event) => {
    event.preventDefault();
    if (Object.values(form).some((value) => !value.trim())) {
      setError('Please fill all fields');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Enter a valid email');
      return;
    }
    if (!/^\d{10}$/.test(form.mobile)) {
      setError('Mobile number must be 10 digits');
      return;
    }

    setStudents([...students, form]);
    setForm(empty);
    setError('');
  };

  const box = { maxWidth: '800px', margin: '40px auto', fontFamily: 'Arial, sans-serif' };
  const input = { width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' };

  return (
    <div style={box}>
      <h1>Student Registration</h1>

      <form onSubmit={submit}>
        <input style={input} name="roll" value={form.roll} onChange={change} placeholder="Roll Number" />
        <input style={input} name="name" value={form.name} onChange={change} placeholder="Name" />
        <input style={input} name="email" value={form.email} onChange={change} placeholder="Email" />
        <input style={input} name="branch" value={form.branch} onChange={change} placeholder="Branch" />
        <input style={input} name="mobile" value={form.mobile} onChange={change} placeholder="Mobile Number" />
        <button type="submit" style={{ ...input, cursor: 'pointer' }}>Register</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {students.length > 0 && (
        <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr>
              <th>Roll Number</th>
              <th>Name</th>
              <th>Email</th>
              <th>Branch</th>
              <th>Mobile Number</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index}>
                <td>{student.roll}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.branch}</td>
                <td>{student.mobile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
