import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:5001/api" });
// Add a request interceptor to include the token in headers
API.interceptors.request.use((req) => {
  if (localStorage.getItem("token")) {
    req.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
  }
  return req;
});
// Auth
export const login = (formData) => API.post("/auth/login", formData);
// Books
export const addBook = (bookData) => API.post("/books/add", bookData);
export const getAllBooks = () => API.get("/books");
export const findBookByBarcode = (barcode) => API.get(`/books/scan/${barcode}`);

// Students
export const registerStudent = (studentData) =>
  API.post("/students/register", studentData);
export const getStudentProfile = (studentId) =>
  API.get(`/students/${studentId}`);

// Transactions
export const issueBook = (data) => API.post("/transactions/issue", data);
export const returnBook = (data) => API.post("/transactions/return", data);
export const getTransactionLogs = () => API.get("/transactions/logs");
