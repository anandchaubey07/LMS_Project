import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = `${process.env.REACT_APP_API_URL}/api/courses`;
function CourseManagement() {
    const [courses, setCourses] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        price: "",
        instructor: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchCourses = async () => {
        try {
            setLoading(true);

            const response = await axios.get(API_URL);

            setCourses(response.data);
            setError("");
        } catch (err) {
            setError("Unable to load courses.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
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
            await axios.post(API_URL, {
                ...formData,
                price: Number(formData.price),
            });

            setFormData({
                title: "",
                description: "",
                price: "",
                instructor: "",
            });

            fetchCourses();
        } catch (err) {
            setError("Unable to create course.");
        }
    };

    return (
        <div className="section">

            <h2>Course Management</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Course Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Course Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="instructor"
                    placeholder="Instructor"
                    value={formData.instructor}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Create Course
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
                        <th>Title</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Instructor</th>
                    </tr>
                </thead>

                <tbody>

                    {courses.map((course) => (
                        <tr key={course._id}>
                            <td>{course.title}</td>
                            <td>{course.description}</td>
                            <td>₹ {course.price}</td>
                            <td>{course.instructor}</td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default CourseManagement;