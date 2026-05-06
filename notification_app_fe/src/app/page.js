
"use client";

import { useEffect, useState } from "react";
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../services/notificationService";
import { sortNotifications } from "../utils/priority";

export default function Home() {

    const [notifications, setNotifications] = useState([]);

    const [filter, setFilter] = useState("All");

    useEffect(() => {

        async function loadNotifications() {

            const data = await fetchNotifications();

            const sorted = sortNotifications(data);

            setNotifications(sorted);
        }

        loadNotifications();

    }, []);

    const filteredNotifications =
        filter === "All"
            ? notifications
            : notifications.filter(item => item.Type === filter);

    return (

        <div className="container">

            <h1>Campus Notifications</h1>

            <div className="filterBox">

                <button onClick={() => setFilter("All")}>All</button>

                <button onClick={() => setFilter("Placement")}>Placement</button>

                <button onClick={() => setFilter("Result")}>Result</button>

                <button onClick={() => setFilter("Event")}>Event</button>

            </div>

            {
                filteredNotifications.map((item) => (

                    <NotificationCard
                        key={item.ID}
                        item={item}
                    />
                ))
            }

        </div>
    );
}