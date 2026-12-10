import { useState} from 'react'
import  ChatInput  from './component/chatInput'
import  ChatMassageData  from './component/ChatmessageData';
import './App.css'


 function App() {
            const [sandMassages, setMassageFunction] = useState([]);

            return (
                <div className="App-container">
                    <ChatMassageData sandMassages={sandMassages} />
                    <ChatInput sandMassages={sandMassages} setMassageFunction={setMassageFunction} />
                </div>
            )
        }

export default App
