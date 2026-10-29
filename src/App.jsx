import './App.css';
import Education from './components/builders/education';
import  Personal  from './components/builders/personal';
import  Experience  from './components/builders/experience';
import Builder from './components/builders/builder';
import Review from './components/reviewers/review';
import formReducer, { initialForm } from './components/cvReducer';
import { CVContext, CVDispatchContext } from './components/cvContext';
import { useReducer } from 'react';

function App() {
  const [tasks, dispatch] = useReducer(formReducer, initialForm);

  return (
    <div className='container'>
    <Builder>
      
      <CVContext value={tasks}>
        <CVDispatchContext value={dispatch}>
          <Personal />
          <Education />
          <Experience />
        </CVDispatchContext>
      </CVContext>

    </Builder>
    
    <Review>

    </Review>
    </div>
  );
}

export default App
