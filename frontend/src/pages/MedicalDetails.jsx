import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ALLERGY_OPTIONS = [
  '',
  'Peanuts',
  'Tree nuts',
  'Milk',
  'Eggs',
  'Fish',
  'Shellfish',
  'Wheat',
  'Soy',
  'Pollen',
  'Dust mites',
  'Pet dander',
  'Latex',
  'Mold',
  'Other'
];

const CHRONIC_OPTIONS = [
  '',
  'Diabetes',
  'Hypertension',
  'Asthma',
  'COPD',
  'Heart Disease',
  'Arthritis',
  'Thyroid Disorder',
  'Cancer',
  'Epilepsy',
  'Other'
];

const IMMUNIZATION_OPTIONS = [
  '',
  'COVID-19',
  'Influenza',
  'Hepatitis B',
  'Tetanus',
  'MMR',
  'Varicella',
  'HPV',
  'Pneumococcal',
  'Other'
];

const MedicalDetails = () => {
  const userId = localStorage.getItem('userId');
  const [form, setForm] = useState({
    allergies: '',
    medications: '',
    chronic: '',
    surgeries: '',
    immunizations: '',
    family: ''
  });
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    axios.get(`http://localhost:5000/api/medical-details/${userId}`)
      .then(res => {
        if (res.data) setForm({
          allergies: res.data.allergies || '',
          medications: res.data.medications || '',
          chronic: res.data.chronic || '',
          surgeries: res.data.surgeries || '',
          immunizations: res.data.immunizations || '',
          family: res.data.family || ''
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
    setError('');
  };

  const validate = () => {
    const errors = {};
    if (!form.allergies.trim()) errors.allergies = 'Allergies required';
    if (!form.medications.trim()) errors.medications = 'Medications required';
    if (!form.chronic.trim()) errors.chronic = 'Chronic conditions required';
    if (!form.surgeries.trim()) errors.surgeries = 'Surgeries required';
    if (!form.immunizations.trim()) errors.immunizations = 'Immunizations required';
    if (!form.family.trim()) errors.family = 'Family history required';
    return errors;
  };

  const handleSave = async e => {
    e.preventDefault();
    if (!userId) {
      setError('User not logged in');
      toast.error('User not logged in');
      return;
    }
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setError('Please fill all fields.');
      toast.error('Please fill all fields.');
      return;
    }
    try {
      await axios.post(`http://localhost:5000/api/medical-details/${userId}`, {
        ...form
      });
      setSaved(true);
      setError('');
      toast.success('Medical details saved!');
    } catch (err) {
      setError('Failed to save.');
      toast.error('Failed to save.');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: 40 }}>Loading...</div>;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0eafc 0%, #f7e8ff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Poppins, Arial, sans-serif',
      padding: '2em 0'
    }}>
      <div style={{
        maxWidth: 480,
        width: '100%',
        background: '#fff',
        borderRadius: 28,
        boxShadow: '0 8px 32px rgba(123, 97, 255, 0.13)',
        padding: '2.7em 2.2em 2.2em 2.2em',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <ToastContainer position="top-center" autoClose={2000} />
        <h2 style={{ color: '#7c3aed', fontWeight: 800, fontSize: '2.1rem', marginBottom: 24, textAlign: 'center', letterSpacing: 1 }}>Medical Details</h2>
        <form onSubmit={handleSave} style={{ width: '100%' }}>
          <label style={{ fontWeight: 600, color: '#1769aa', marginBottom: 6, display: 'block' }}>Allergies
            <select name="allergies" value={form.allergies} onChange={handleChange} style={{ width: '100%', marginBottom: 18, padding: 12, borderRadius: 12, border: '2px solid #7c3aed', fontSize: '1.08rem', marginTop: 6 }}>
              {ALLERGY_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt || 'Select an allergy'}</option>
              ))}
            </select>
          </label>
          <label style={{ fontWeight: 600, color: '#1769aa', marginBottom: 6, display: 'block' }}>Current Medications
            <input name="medications" value={form.medications} onChange={handleChange} style={{ width: '100%', marginBottom: 18, padding: 12, borderRadius: 12, border: '2px solid #7c3aed', fontSize: '1.08rem', marginTop: 6 }} />
          </label>
          <label style={{ fontWeight: 600, color: '#1769aa', marginBottom: 6, display: 'block' }}>Chronic Conditions
            <select name="chronic" value={form.chronic} onChange={handleChange} style={{ width: '100%', marginBottom: 18, padding: 12, borderRadius: 12, border: '2px solid #7c3aed', fontSize: '1.08rem', marginTop: 6 }}>
              {CHRONIC_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt || 'Select a condition'}</option>
              ))}
            </select>
          </label>
          <label style={{ fontWeight: 600, color: '#1769aa', marginBottom: 6, display: 'block' }}>Surgeries/Hospitalizations
            <input name="surgeries" value={form.surgeries} onChange={handleChange} style={{ width: '100%', marginBottom: 18, padding: 12, borderRadius: 12, border: '2px solid #7c3aed', fontSize: '1.08rem', marginTop: 6 }} />
          </label>
          <label style={{ fontWeight: 600, color: '#1769aa', marginBottom: 6, display: 'block' }}>Immunizations
            <select name="immunizations" value={form.immunizations} onChange={handleChange} style={{ width: '100%', marginBottom: 18, padding: 12, borderRadius: 12, border: '2px solid #7c3aed', fontSize: '1.08rem', marginTop: 6 }}>
              {IMMUNIZATION_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt || 'Select an immunization'}</option>
              ))}
            </select>
          </label>
          <label style={{ fontWeight: 600, color: '#1769aa', marginBottom: 6, display: 'block' }}>Family Medical History
            <input name="family" value={form.family} onChange={handleChange} style={{ width: '100%', marginBottom: 24, padding: 12, borderRadius: 12, border: '2px solid #7c3aed', fontSize: '1.08rem', marginTop: 6 }} />
          </label>
          <button type="submit" style={{ background: 'linear-gradient(90deg, #7c3aed 0%, #00bcd4 100%)', color: '#fff', border: 'none', borderRadius: 14, padding: '1rem 2.5rem', fontWeight: 700, fontSize: '1.15rem', cursor: 'pointer', marginBottom: 18, width: '100%', boxShadow: '0 2px 8px #e3d0ff', letterSpacing: 1, transition: 'background 0.2s' }}>Save</button>
          {saved && <div style={{ color: '#43a047', fontWeight: 700, marginTop: 8, textAlign: 'center' }}>Saved!</div>}
          {error && <div style={{ color: '#b71c1c', fontWeight: 700, marginTop: 8, textAlign: 'center' }}>{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default MedicalDetails; 