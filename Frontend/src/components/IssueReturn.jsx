import React, { useState, useEffect } from 'react';
import api from '../services/api';
// optional scanner import:
import { Html5QrcodeScanner } from "html5-qrcode";

export default function IssueReturn() {
    const [studentId, setStudentId] = useState('');
    const [bookId, setBookId] = useState('');
    const [result, setResult] = useState(null);

    const issue = async () => {
        try {
            const res = await api.post('/transactions/issue', { studentId, bookId });
            setResult(res.data);
        } catch (err) {
            setResult(err?.response?.data || { error: err.message });
        }
    };

    const returnBook = async () => {
        try {
            const res = await api.post('/transactions/return', { bookId });
            setResult(res.data);
        } catch (err) {
            setResult(err?.response?.data || { error: err.message });
        }
    };

    // Optional: small scanner demo (scans once and fills bookId)
    useEffect(() => {
        // keep this optional — only run on pages where camera is allowed
        // Add a div with id="scanner" in JSX to allow scanner
        // comment out if you want to avoid camera permissions
        try {
            const scanner = new Html5QrcodeScanner(
                "scanner",
                { fps: 10, qrbox: 250 },
                false
            );
            scanner.render((decodedText) => {
                // on success we pick the decoded text as bookId (or studentId depending usage)
                setBookId(decodedText);
                scanner.clear().catch(() => { });
            }, (err) => {
                // ignore scanning errors
            });
            return () => { scanner.clear().catch(() => { }); };
        } catch (e) {
            // ignore if html5-qrcode not available in environment
        }
    }, []);

    return (
        <div>
            <h3>Issue / Return</h3>
            <div>
                <strong>Manual issue:</strong><br />
                <input placeholder="studentId" value={studentId} onChange={e => setStudentId(e.target.value)} />
                <input placeholder="bookId" value={bookId} onChange={e => setBookId(e.target.value)} />
                <button onClick={issue}>Issue Book</button>
                <button onClick={returnBook}>Return Book</button>
            </div>

            <div style={{ marginTop: 12 }}>
                <div id="scanner" style={{ width: 300, height: 300 }}></div>
                <small>Use camera scanner (optional). For testing you can type bookId/studentId manually.</small>
            </div>

            <div style={{ marginTop: 12 }}>
                <pre>{result ? JSON.stringify(result, null, 2) : 'No result yet'}</pre>
            </div>
        </div>
    );
}
