import robotimagefile from '../assets/robot.png'
import userimagefile from '../assets/user.png'

export function ChatMassageHtml(props) {
            const { massage } = props;
            const { sander } = props;

            return (

                <div className={sander === 'robot' ? "massage-box-robot" : "massage-box-user"}>
                    {sander === 'robot' && <img src={robotimagefile} className="image" />}
                    <div className="massage-box">
                        {massage}
                    </div>
                    {sander === 'user' && <img src={userimagefile} className="image" />}
                </div>

            )
        }