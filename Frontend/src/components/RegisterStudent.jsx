import React, { useState } from 'react';
import api from '../services/api';
import styles from './styles/components.module.css';

export default function RegisterStudent() {
    const [studentId, setStudentId] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [registered, setRegistered] = useState(null);

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/students/register', { studentId, name, email });
            setRegistered(res.data.student);
        } catch (err) {
            alert(err?.response?.data?.message || err.message);
        }
    };

    return (
        <div className={styles.container}>
            <h3>Register Student</h3>
            <form onSubmit={submit}>
                <div className={styles.formGroup}>
                    <input className={styles.input} placeholder="Student ID (e.g., S123)" value={studentId} onChange={e => setStudentId(e.target.value)} required />
                </div>
                <div className={styles.formGroup}>
                    <input className={styles.input} placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div className={styles.formGroup}>
                    <input className={styles.input} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <button className={styles.button} type="submit">Register</button>
            </form>

            {registered && (
                <div className={styles.card}>
                    <h4>Registered:</h4>
                    <p>{registered.studentId} - {registered.name}</p>
                    <img className={styles.qrImg} src={registered.qrCode} alt="qr" width={150} />
                </div>
            )}
        </div>
    );
}
