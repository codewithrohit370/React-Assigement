import  useAutoScroll  from "./autoScroll"
import { ChatMassageHtml } from "./ChatMessageHtml"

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

export default ChatMassageData        