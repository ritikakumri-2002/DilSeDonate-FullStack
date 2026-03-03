import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const [ngos, setNgos] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchNgos = async () => {
            try {
                const res = await API.get("/ngos");
                setNgos(res.data);
            }catch (error) {
                console.error("Error fetching NGOs", error);
            }
        };

        fetchNgos();
    }, []);

    const handleDonate = (ngoId) => {
        navigate(`/donate/${ngoId}`);
    };

    return (
        <div>
            <h1>Available NGOs</h1>

            {ngos.length === 0 ? (
                <p>No NGOs found</p>
            ) : (
                ngos.map((ngo) => (
                    <div key={ngo.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
                        <h3>{ngo.name}</h3>
                        <p><strong>Category:</strong> {ngo.category}</p>
                        <p><strong>Address:</strong> {ngo.address}</p>

                        { localStorage.getItem("token") ? (
                            <button onClick={() => handleDonate(ngo._id)}>
                                Donate ❤️
                            </button>
                        ): ( <p style={{ color: "Red"}}>Login to doante</p>

                        )}
                    </div>
                ))
            )}
        </div>
    );
};

export default Home;