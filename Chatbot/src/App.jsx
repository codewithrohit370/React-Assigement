import { useState , useRef , useEffect} from 'react'
import { Chatbot} from 'supersimpledev'
import './App.css'

  function ChatInput({ sandMassages, setMassageFunction }) {
            const [inputText, setInputText] = useState('')
            const [isLoading, setLoading] = useState(false)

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
                        massage: <img src="loading-spinner.gif" className="loading-spinner" />,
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
                </div>
            )
        }

        function ChatMassageHtml(props) {
            const { massage } = props;
            const { sander } = props;

            return (

                <div className={sander === 'robot' ? "massage-box-robot" : "massage-box-user"}>
                    {sander === 'robot' && <img src="robot.png" className="image" />}
                    <div className="massage-box">
                        {massage}
                    </div>
                    {sander === 'user' && <img src="user.png" className="image" />}
                </div>

            )
        }

        function useAutoScroll(dependencies) {
            let containerRef = useRef(null)

            useEffect(() => {
                let chatMessageElm = containerRef.current;
                if (chatMessageElm) {
                    chatMessageElm.scrollTop = chatMessageElm.scrollHeight;
                }
            }, [dependencies])

            return containerRef
        }

        function ChatMassageData({ sandMassages }) {
            let chatMessageRef = useAutoScroll([sandMassages])
            if (sandMassages.length === 0) {
                return (
                    <div className="massage-container">
                        <p className="WelcomeName">Welcome to the ChatBot project! Send a message using the textbox below.</p>
                    </div>
                )
            }

            return (
                <div className="massage-container" ref={chatMessageRef}>
                    {sandMassages.map((ChatMassage) => {
                        return (
                            <ChatMassageHtml
                                massage={ChatMassage.massage}
                                sander={ChatMassage.sander}
                                key={ChatMassage.id}
                            />
                        )
                    })}
                </div>
            )

        }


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
