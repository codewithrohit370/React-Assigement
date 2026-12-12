import { useState } from "react";
import { Chatbot} from 'supersimpledev'
import loader from '../assets/loading-spinner.gif'

 function ChatInput({ sandMassages, setMassageFunction }) {
            const [inputText, setInputText] = useState('')
            const [isLoading, setLoading] = useState(false)

            function ClearChatBox(){
                setMassageFunction([]);
            }

            function saveInputText(event) {
                setInputText(event.target.value)
            }

            async function sandMassgae() {
                if (isLoading || inputText === '') {
                    return;
                }
                setLoading(true)
                setInputText('')
                const newMassgae = [
                    ...sandMassages, {
                        massage: inputText,
                        sander: "user",
                        id: crypto.randomUUID()
                    }
                ]
                setMassageFunction(newMassgae)

                setMassageFunction([
                    ...newMassgae, {
                        massage: <img src={loader} className="loading-spinner" />,
                        sander: "robot",
                        id: crypto.randomUUID()
                    }
                ])

                const response = await Chatbot.getResponseAsync(inputText)
                setMassageFunction([
                    ...newMassgae, {
                        massage: response,
                        sander: "robot",
                        id: crypto.randomUUID()
                    }
                ])

                setLoading(false)

            }

            function keyDown(event) {
                if (event.key == "Enter") {
                    sandMassgae();
                } else if (event.key == "Escape") {
                    setInputText("")
                }
            }


            return (
                <div className="input-container">
                    <input type="text" placeholder="Sand Massage to ChatBot" className="input-section" onChange={saveInputText} value={inputText} onKeyDown={keyDown} />
                    <button onClick={sandMassgae} className="submit-btn">Submit</button>
                    <button onClick={ClearChatBox} className="clear-btn">Clear</button>
                </div>
            )
        }

export default ChatInput;        