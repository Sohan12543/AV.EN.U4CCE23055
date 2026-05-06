import "./globals.css";

export const metadata = {
    title: "Campus Notifications"
};

export default function RootLayout({ children }) {

    return (
        <html>
            <body>{children}</body>
        </html>
    );
}