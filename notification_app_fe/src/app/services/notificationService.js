import axios from "axios";
import { Log } from "../utils/logger";

export async function fetchNotifications() {

    try {

        const response = await axios.get(
            "http://localhost:5000/notifications"
        );

        await Log(
            "frontend",
            "info",
            "api",
            "Notifications fetched successfully"
        );

        return response.data.notifications;

    } catch (error) {

        await Log(
            "frontend",
            "error",
            "api",
            "Failed to fetch notifications"
        );

        return [];
    }
}