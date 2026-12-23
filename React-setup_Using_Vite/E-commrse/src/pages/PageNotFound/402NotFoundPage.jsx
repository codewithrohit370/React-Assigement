import { Header } from "../../components/Header"
import './402NotFoundPage.css'
import notFoundImage from '../../assets/images.jfif';

export function NotFoundPage({cart}){
    return (
        <>
            <Header cart={cart}/>

            <div className="PageContainer">
                <img src={notFoundImage} />
                <p>Page Not Found</p>
            </div>
        </>
    )
}