import { useContext } from "react";
import { CVContext } from '../cvContext';

export default function Dashboard() {
    const tasks = useContext(CVContext);

    if (!tasks.personal) {
        return (
            <div className="profile">
                <h2>User Profile</h2>
                <p>No personal data available yet. Please fill your personal info to see your cv review</p>
            </div>
        );
    } else{
        return(
            <div className="profile">
                <h2>User Profile</h2>
                <div className="profile-details">
                    <p>Firstname: {tasks.personal.name}</p>
                    <p>Lastname: {tasks.personal.surname}</p>
                    <p>ID no.: {tasks.personal.id}</p>
                    <p>Email: {tasks.personal.email}</p>
                    <p>Phone no.: {tasks.personal.number}</p>
                    <p>Summary: {tasks.personal.summary}</p>
                </div>
            </div>
        );
    }
}