import { useState , useEffect} from 'react'
import  ChatInput  from './component/chatInput'
import  ChatMassageData  from './component/ChatmessageData';
import './App.css'


 function App() {
            const [sandMassages, setMassageFunction] = useState(()=>{
                const savedMessage = localStorage.getItem('chatMessages');

                return savedMessage ? JSON.parse(savedMessage) : [];
            });

            useEffect(()=>{
                localStorage.setItem('chatMessages', JSON.stringify(sandMassages));
            } , [sandMassages]);

            return (
                <div className="App-container">
                    <ChatMassageData sandMassages={sandMassages} />
                    <ChatInput sandMassages={sandMassages} setMassageFunction={setMassageFunction} />
                </div>
            )
        }

export default App
