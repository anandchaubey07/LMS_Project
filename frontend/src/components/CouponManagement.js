import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = `${process.env.REACT_APP_API_URL}/api/coupons`;

function CouponManagement() {
    const [coupons, setCoupons] = useState([]);

    const [formData, setFormData] = useState({
        code: "",
        discount: "",
        isActive: true,
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchCoupons = async () => {
        try {
            setLoading(true);

            const response = await axios.get(API_URL);

            setCoupons(response.data);
            setError("");
        } catch (err) {
            setError("Unable to load coupons.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCoupons();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(API_URL, {
                ...formData,
                discount: Number(formData.discount),
            });

            setFormData({
                code: "",
                discount: "",
                isActive: true,
            });

            fetchCoupons();
        } catch (err) {
            setError("Unable to create coupon.");
        }
    };

    return (
        <div className="section">

            <h2>Coupon Management</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="code"
                    placeholder="Coupon Code"
                    value={formData.code}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="discount"
                    placeholder="Discount"
                    value={formData.discount}
                    onChange={handleChange}
                    required
                />

                <label>
                    <input
                        type="checkbox"
                        name="isActive"
                        checked={formData.isActive}
                        onChange={handleChange}
                    />
                    Active
                </label>

                <button type="submit">
                    Create Coupon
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
                        <th>Code</th>
                        <th>Discount</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>

                    {coupons.map((coupon) => (
                        <tr key={coupon._id}>
                            <td>{coupon.code}</td>
                            <td>{coupon.discount}</td>
                            <td>
                                {coupon.isActive ? "Active" : "Inactive"}
                            </td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default CouponManagement;