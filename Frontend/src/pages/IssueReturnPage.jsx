import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { issueBook, returnBook } from '../services/api';

const IssueReturnPage = () => {
    const [studentId, setStudentId] = useState('');
    const [bookBarcode, setBookBarcode] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        // This function sets up the QR scanner
        const scanner = new Html5QrcodeScanner(
            "qr-reader", // The ID of the div element for the scanner
            { fps: 10, qrbox: { width: 250, height: 250 } },
            /* verbose= */ false
        );

        // This function handles the result of a successful scan
        function onScanSuccess(decodedText, decodedResult) {
            // Stop the scanner and update the student ID
            scanner.clear();
            setStudentId(decodedText);
            setMessage(`Student ID Scanned: ${decodedText}`);
        }

        // Render the scanner
        scanner.render(onScanSuccess);

        // Cleanup function to clear the scanner when the component unmounts
        return () => {
            // Check if scanner is still running before clearing
            if (scanner && scanner.getState() !== 2) { // 2 is NOT_STARTED state
                scanner.clear().catch(error => console.error("Failed to clear scanner", error));
            }
        };
    }, []); // The empty array ensures this effect runs only once

    const handleIssue = async () => {
        if (!studentId || !bookBarcode) {
            setMessage('Please scan a student ID and enter a book barcode.');
            return;
        }
        try {
            const { data } = await issueBook({ student_id: studentId, book_barcode: bookBarcode });
            setMessage(`Success: ${data.message}`);
            // Clear fields
            setStudentId('');
            setBookBarcode('');
        } catch (error) {
            setMessage(`Error: ${error.response?.data?.message || 'Issue failed'}`);
        }
    };

    const handleReturn = async () => {
        if (!bookBarcode) {
            setMessage('Please enter the book barcode to return.');
            return;
        }
        try {
            const { data } = await returnBook({ book_barcode: bookBarcode });
            setMessage(`Success: Book returned. Fine: ₹${data.fine_charged}`);
            setBookBarcode('');
        } catch (error) {
            setMessage(`Error: ${error.response?.data?.message || 'Return failed'}`);
        }
    };

    return (
        <div>
            <h2>Issue / Return Books</h2>
            {message && <p style={{ color: message.startsWith('Error') ? 'red' : 'green' }}>{message}</p>}

            <div>
                <h3>Scan Student QR Code</h3>
                {/* This div is where the QR scanner will be rendered */}
                <div id="qr-reader" style={{ width: '300px' }}></div>
                {studentId && <p><strong>Selected Student ID:</strong> {studentId}</p>}
            </div>

            <hr style={{ margin: '20px 0' }} />

            <div>
                <h3>Enter Book Barcode</h3>
                <input
                    type="text"
                    placeholder="Enter Book Barcode Manually"
                    value={bookBarcode}
                    onChange={(e) => setBookBarcode(e.target.value)}
                />
            </div>

            <button onClick={handleIssue} style={{ marginRight: '10px' }}>Issue Book</button>
            <button onClick={handleReturn}>Return Book</button>
        </div>
    );
};

export default IssueReturnPage;