import { useEffect, useState } from "react";
import axios from "axios";

const PAYMENT_API = `${process.env.REACT_APP_API_URL}/api/payments`;
const USER_API = `${process.env.REACT_APP_API_URL}/api/users`;
function PaymentManagement() {
    const [payments, setPayments] = useState([]);
    const [users, setUsers] = useState([]);

    const [formData, setFormData] = useState({
        amount: "",
        paymentMethod: "",
        status: "pending",
        userId: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchPayments = async () => {
        try {
            setLoading(true);

            const response = await axios.get(PAYMENT_API);

            setPayments(response.data);
        } catch (err) {
            setError("Unable to load payments.");
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await axios.get(USER_API);
            setUsers(response.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchPayments();
        fetchUsers();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(PAYMENT_API, {
                ...formData,
                amount: Number(formData.amount),
            });

            setFormData({
                amount: "",
                paymentMethod: "",
                status: "pending",
                userId: "",
            });

            fetchPayments();
        } catch (err) {
            setError("Unable to create payment.");
        }
    };

    return (
        <div className="section">

            <h2>Payment Management</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="paymentMethod"
                    placeholder="Payment Method"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    required
                />

                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                </select>

                <select
                    name="userId"
                    value={formData.userId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select User</option>

                    {users.map((user) => (
                        <option key={user._id} value={user._id}>
                            {user.name}
                        </option>
                    ))}
                </select>

                <button type="submit">
                    Create Payment
                </button>

            </form>

            {loading && (
                <p className="loading">
                    Loading...
                </p>
            )}

            {error && (
                <p className="error">
                    {error}
                </p>
            )}

            <table>

                <thead>
                    <tr>
                        <th>User</th>
                        <th>Amount</th>
                        <th>Method</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>

                    {payments.map((payment) => (
                        <tr key={payment._id}>
                            <td>
                                {payment.userId
                                    ? payment.userId.name
                                    : "N/A"}
                            </td>

                            <td>₹ {payment.amount}</td>

                            <td>{payment.paymentMethod}</td>

                            <td>{payment.status}</td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default PaymentManagement;