import { useContext } from "react";
import { CVContext } from "../cvContext";

export default function ExpDashboard() {
    const expTasks = useContext(CVContext);

    if (!expTasks.experience) {
        return (
            <div className="experience">
                <h2>User Experience</h2>
                <p>No experience information available yet.</p>
            </div>
        );
    }

    return(
        <div className="experience">
            <h2>User Experience</h2>
            { expTasks.experience ? expTasks.experience.map( exp =>

                <div className="profile-experience">
                    <p>Company: {exp.company}</p>
                    <p>Position: {exp.position}</p>
                    <p>Responsibilities: {exp.responsibility}</p>
                    <p>Start date: {exp.start}</p>
                    <p>End date: {exp.end}</p>
                </div>
                ) : 
                <div className="profile-experience">
                    <p>Company: {expTasks.experience.company}</p>
                    <p>Position: {expTasks.experience.position}</p>
                    <p>Responsibilities: {expTasks.experience.responsibility}</p>
                    <p>Start date: {expTasks.experience.start}</p>
                    <p>End date: {expTasks.experience.end}</p>
                </div>
            }
        </div>
    );
}