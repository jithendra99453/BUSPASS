import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [showPayment, setShowPayment] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);

    const plans = [
        { id: 1, duration: '1 Month', price: 500, days: 30 },
        { id: 2, duration: '3 Months', price: 1200, days: 90 },
        { id: 3, duration: '6 Months', price: 2200, days: 180 },
    ];

    useEffect(() => {
        if (!user) navigate('/login');
    }, [user, navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    };

    const handleBuyPlan = (plan) => {
        setSelectedPlan(plan);
        setShowPayment(true);
    };

    const confirmPayment = async () => {
        // Mock Payment
        const startDate = new Date();
        const expireDate = new Date();
        expireDate.setDate(startDate.getDate() + selectedPlan.days);

        const planDetails = {
            startDate: startDate,
            expireDate: expireDate,
            route: `${user.startJunction} - ${user.destination}`
        };

        try {
            const res = await axios.post('http://localhost:5000/api/plans/buy', {
                userId: user._id,
                planDetails
            });
            setUser({ ...user, currentPlan: res.data.currentPlan });
            localStorage.setItem('user', JSON.stringify({ ...user, currentPlan: res.data.currentPlan }));
            alert('Payment Successful! Pass Updated.');
            setShowPayment(false);
        } catch (err) {
            console.error(err);
            alert('Payment Failed');
        }
    };

    if (!user) return null;

    const hasActivePlan = user.currentPlan && new Date(user.currentPlan.expireDate) > new Date();

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Student Dashboard</h1>
                    <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
                </div>

                {/* Profile & Current Plan */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8 flex flex-col md:flex-row items-center gap-6">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500">
                        <img src={`http://localhost:5000/${user.photoUrl}`} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold">{user.fullName}</h2>
                        <p className="text-gray-600">{user.collegeName} | {user.branch}</p>
                        <p className="text-gray-600">{user.studentId}</p>

                        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                            <h3 className="font-bold text-blue-800 mb-2">Current Bus Pass Plan</h3>
                            {hasActivePlan ? (
                                <div>
                                    <p><strong>Route:</strong> {user.currentPlan.route}</p>
                                    <p><strong>Valid From:</strong> {new Date(user.currentPlan.startDate).toDateString()}</p>
                                    <p><strong>Expires On:</strong> {new Date(user.currentPlan.expireDate).toDateString()}</p>
                                    <div className="mt-2 bg-green-100 text-green-800 px-3 py-1 inline-block rounded text-sm font-bold">ACTIVE</div>
                                </div>
                            ) : (
                                <p className="text-red-500 font-bold">No Active Plan. Please purchase one below.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Purchase Plans */}
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Purchase New Plan</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {plans.map(plan => (
                        <div key={plan.id} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer border hover:border-blue-500" onClick={() => handleBuyPlan(plan)}>
                            <h3 className="text-xl font-bold mb-2">{plan.duration}</h3>
                            <p className="text-3xl font-bold text-blue-600">₹{plan.price}</p>
                            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Buy Now</button>
                        </div>
                    ))}
                </div>

                {/* Mock Payment Modal */}
                {showPayment && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                        <div className="bg-white p-6 rounded-xl max-w-sm w-full text-center">
                            <h3 className="text-2xl font-bold mb-4">Payment Gateway (Mock)</h3>
                            <p className="mb-4">Pay <strong>₹{selectedPlan.price}</strong> using UPI</p>
                            <div className="flex flex-col gap-3">
                                <button onClick={confirmPayment} className="bg-green-600 text-white py-2 rounded font-bold">Simulate Success</button>
                                <button onClick={() => setShowPayment(false)} className="bg-gray-300 text-gray-800 py-2 rounded">Cancel</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
