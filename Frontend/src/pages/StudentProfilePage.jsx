import React, { useState, useEffect } from 'react';
import QRCode from 'react-qr-code';
import { getStudentProfile } from '../services/api'; // Your API service
import { useParams } from 'react-router-dom'; // To get the student ID from the URL

const StudentProfilePage = () => {
    // 1. Use state to hold the data, loading status, and errors
    const [studentData, setStudentData] = useState(null);
    const [loading, setLoading] = useState(true);
    const { studentId } = useParams(); // Gets the ID from a URL like /profile/S1001

    // 2. Use useEffect to fetch data when the component first loads
    useEffect(() => {
        const fetchStudentData = async () => {
            try {
                const { data } = await getStudentProfile(studentId);
                setStudentData(data);
            } catch (error) {
                console.error("Failed to fetch student profile:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStudentData();
    }, [studentId]); // This effect will re-run if the studentId in the URL changes

    // 3. Show a loading message while waiting for data
    if (loading) {
        return <div>Loading profile...</div>;
    }

    // Handle the case where data couldn't be fetched
    if (!studentData) {
        return <div>Could not load student profile. Please try again later.</div>;
    }

    // 4. Render the component using the fetched data from the state
    return (
        <div>
            <h2>My Profile</h2>
            <h3>{studentData.name}</h3>
            <p>ID: {studentData.student_id}</p>

            <div>
                <h4>My Digital ID</h4>
                <QRCode value={studentData.student_id} size={128} />
                <p>Show this QR to the librarian to issue books.</p>
            </div>

            <div>
                <h4>Issued Books</h4>
                <ul>
                    {(studentData.issuedBooks?.length ?? 0) > 0 ? (
                        studentData.issuedBooks.map((book) => (
                            // Best Practice: Use a unique ID from the data for the key
                            <li key={book._id}>
                                <strong>{book.title}</strong> - Due by: {new Date(book.due_date).toLocaleDateString()}
                            </li>
                        ))
                    ) : (
                        <p>No books currently issued.</p>
                    )}
                </ul>
            </div>

            <div>
                <h4>Pending Fines: ₹{studentData.fines || 0}</h4>
            </div>
        </div>
    );
};

export default StudentProfilePage;