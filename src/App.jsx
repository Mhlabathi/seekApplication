import './App.css';
import EducationDetails from './components/builders/education';
import  PersonalDetails  from './components/builders/personal';
import  ExperienceDetails  from './components/builders/experience';
import Builder from './components/builders/builder';
import Review from './components/reviewers/review';
import MyCV from './components/reviewers/myCV';
import formReducer, { initialForm } from './components/cvReducer';
import { CVContext, CVDispatchContext } from './components/cvContext';
import { useReducer } from 'react';
import Dashboard from './components/reviewers/dashboard';
import EduDashboard from './components/reviewers/eduDashboard';
import ExpDashboard from './components/reviewers/expDashboard';

function App() {
  const [tasks, dispatch] = useReducer(formReducer, initialForm);

  return (
    <div className='container'>
      <CVContext value={tasks}>
      <CVDispatchContext value={dispatch}>
        <Builder>
              <PersonalDetails />
              <EducationDetails />
              <ExperienceDetails />
        </Builder>
    
        <Review>
          <MyCV/>
          {/* <Dashboard />
          <EduDashboard />
          <ExpDashboard /> */}
        </Review>
      </CVDispatchContext>
      </CVContext>
    </div>
  );
}

export default App
