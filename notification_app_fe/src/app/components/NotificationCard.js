export default function NotificationCard({ item }) {

    return (

        <div className="card">

            <h2>{item.Type}</h2>

            <p>{item.Message}</p>

            <small>{item.Timestamp}</small>

        </div>
    );
}