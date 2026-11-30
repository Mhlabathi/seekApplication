import { useContext } from "react";
import { CVContext } from '../cvContext';
import {Document, Page, Text, View, StyleSheet, Line} from "@react-pdf/renderer";

const styles = StyleSheet.create({
        page: {
            position:"relative",
            display: "flex",
            flexDirection: "column",
            paddingTop: 40,
            paddingBottom: 60,
            paddingHorizontal: 40,
            fontSize: 11,
            fontFamily: "Helvetica",
            color: "#1f2937",
        },
        fullName: {
            alignSelf: "center",
            fontFamily:"Helvetica-Bold",
            fontSize: 50,
        },
        personalDetails: {
            position:"relative",
            display: "flex",
            flexDirection: "row",
            justifyContent: "start",
            gap: 12
        },
        summaryView:{
            display:"flex",
            flexDirection:"column",
        },
        summary: {
            fontFamily: "Helvetica-Light"
        },

        // Education View styles
        educationView:{
            display:"flex",
            flexDirection:"column",
        },

        // Experience View styles
        experienceView:{
            display:"flex",
            flexDirection:"column",
        },
        experienceCard:{
            display:"flex",
            flexDirection:"column",
        },experienceTitle:{fontWeight: "bold", fothSize: 12}, experienceCompany:{fontWeight: "bold", fontSize: 9, fontStyle: "italic"}, experienceResponsibility:{fontWeight: "light", fontSize: 5},
        
        // Skills View styles
        skillsView:{
            display:"flex",
            flexDirection:"column",
        },

        // Refrences View styles
        referencesView:{
            display:"flex",
            flexDirection:"column",
        },
        durationDates:{
            right:-10,
            fontStyle:"italic"
        }
    })

export default function MyCV(){
    const tasks = useContext(CVContext);

    return(
        <Document>
            <Page size="A4" style={styles.page}>
                <View>
                    <Text style={styles.fullName} > {tasks.personal.name} <span> </span>{tasks.personal.surname} </Text>
                </View>

                <View style={styles.personalDetails}>
                    <Text> {tasks.personal.email} </Text>
                    <Text>|</Text>
                    <Text> {tasks.personal.number} </Text>
                </View>
                <Line>_____________________________________________________________________________________________</Line>
                
                <View style={styles.summaryView}>
                    <Text style={{fontFamily:"Helvetica", fontSize:20, marginTop:10}}>Proffesional Summary</Text>
                    <Line>_____________________________________________________________________________________________</Line>
                    <Text style={styles.summary}> {tasks.personal.summary} </Text>
                    <Line>_____________________________________________________________________________________________</Line>
                </View>

                <View style={styles.educationView}>
                    <Text style={{fontFamily:"Helvetica", fontSize:20, marginTop:10}}>Education</Text>
                    <Line>_____________________________________________________________________________________________</Line>
                    <Text style={styles.courseName}> {tasks.education.course}</Text>
                    <Text style={styles.courseSchool}> {tasks.education.school} </Text>
                    <Text style={styles.durationDates}> {tasks.education.start} - {tasks.education.end} </Text>
                    <Line>_____________________________________________________________________________________________</Line>
                </View>

                <View style={styles.experienceView}>
                    <Text style={{fontFamily:"Helvetica", fontSize:20, marginTop:10}}>Experience </Text>
                    <Line>_____________________________________________________________________________________________</Line>
                    {/* Map The experiences here */}
                    <View style={styles.experienceCard}>
                        <Text style={styles.experienceTitle}> {tasks.experience.position} </Text>
                        <Text style={styles.experienceCompany}> {tasks.experience.company} </Text>
                        <Text style={styles.experienceResponsibility}> {tasks.experience.responsibility} </Text>
                        <Text style={styles.durationDates}> {tasks.education.start} - {tasks.education.end} </Text>
                    </View>
                </View>
                
            </Page>
        </Document>
    )
}