
export default function formReducer(tasks, action){
    switch(action.type){
        case 'SAVE_PERSONAL':
            {
               return {
                ...tasks,
                personal: action.personal,
               } 
            }
        case 'SAVE_EDUCATION':
            {
               return {
                ...tasks,
                education: action.education,
               } 
            }
        case 'SAVE_EXPERIENCE':
            {
               return {
                ...tasks,
                experience: action.experience,
               } 
            }
        case 'SAVE_SKILLS':
            {
               return {
                ...tasks,
                skills: action.skills,
               } 
            }
        case 'SAVE_REFRENCES':
            {
               return {
                ...tasks,
                refrences: action.refrences,
               } 
            }
    }
}

export const initialForm = {
    //Personal Details
    personal: {
        name: '',
        surname: '',
        id: '',
        email: '',
        address: '',
        phone: '',
        summary: ''
    },

    //Educational Details
    education: {
        course: '',
        school: '',
        start: '',
        end: ''
    },

    //Experience Details
    experience: [], //{title: '', company: '', start: Date, end: Date, responsibilities:[point1, point2, ...]}

    //Skillset
    skills: [], //{name: '', description: '', level: ''}

    refrences: [], //{name: '', title: '', company: '', contact: ''}

};