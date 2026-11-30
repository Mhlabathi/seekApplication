import { useContext } from "react";
import { CVContext } from "../cvContext";

export default function EduDashboard() {
    const eduTasks = useContext(CVContext);

    if (!eduTasks.education) {
        return (
            <div className="profile">
                <h2>Education</h2>
                <p>No personal data available yet.</p>
            </div>
        );
    }

    return(
        <div className="profile">
            <h2>User Education</h2>
            <div className="profile-education">
                <p>Course: {eduTasks.education.course}</p>
                <p>School: {eduTasks.education.school}</p>
                <p>Start date: {eduTasks.education.start}</p>
                <p>Finish: {eduTasks.education.end}</p>
            </div>
        </div>
    );
}