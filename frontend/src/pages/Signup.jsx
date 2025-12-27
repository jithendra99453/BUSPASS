import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        studentId: '', password: '', fullName: '', collegeName: '',
        age: '', currentYear: '', branch: '', gender: '',
        startJunction: '', destination: ''
    });
    const [photo, setPhoto] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setPhoto(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (photo) data.append('photo', photo);

        try {
            const res = await axios.post('http://localhost:5000/api/auth/signup', data);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            window.location.href = '/dashboard'; // Force reload to update auth state in App
        } catch (err) {
            alert(err.response?.data?.message || 'Signup Failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl">
                <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Student Bus Pass Signup</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" name="studentId" placeholder="Student ID" onChange={handleChange} required className="p-3 border rounded" />
                    <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="p-3 border rounded" />
                    <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} required className="p-3 border rounded" />
                    <input type="text" name="collegeName" placeholder="College Name" onChange={handleChange} required className="p-3 border rounded" />
                    <input type="number" name="age" placeholder="Age" onChange={handleChange} required className="p-3 border rounded" />
                    <input type="text" name="currentYear" placeholder="Current Year" onChange={handleChange} required className="p-3 border rounded" />
                    <input type="text" name="branch" placeholder="Branch" onChange={handleChange} required className="p-3 border rounded" />

                    <select name="gender" onChange={handleChange} required className="p-3 border rounded">
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>

                    <input type="text" name="startJunction" placeholder="Start Junction" onChange={handleChange} required className="p-3 border rounded" />
                    <input type="text" name="destination" placeholder="Destination" onChange={handleChange} required className="p-3 border rounded" />

                    <div className="md:col-span-2">
                        <label className="block mb-2 font-semibold">Face Photo</label>
                        <input type="file" accept="image/*" onChange={handleFileChange} required className="w-full p-2 border rounded" />
                    </div>

                    <button type="submit" className="md:col-span-2 bg-blue-600 text-white p-3 rounded font-bold hover:bg-blue-700 transition">Sign Up</button>
                </form>
                <p className="mt-4 text-center">
                    Already have an account? <Link to="/login" className="text-blue-600">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
