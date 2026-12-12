import robotimagefile from '../assets/robot.png'
import userimagefile from '../assets/user.png'
import dayjs from 'dayjs'

export function ChatMassageHtml(props) {
            const { massage } = props;
            const { sander } = props;
            const time = dayjs().valueOf();

            return (

                <div className={sander === 'robot' ? "massage-box-robot" : "massage-box-user"}>
                    {sander === 'robot' && <img src={robotimagefile} className="image" />}
                    <div className="massage-box">
                        {massage}
                        <p>{dayjs(time).format('h:mma')}</p>
                    </div>
                    {sander === 'user' && <img src={userimagefile} className="image" />}
                </div>

            )
        }