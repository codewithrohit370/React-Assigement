import { Header } from "../../components/Header"
import './402NotFoundPage.css'

export function NotFoundPage(){
    return (
        <>
            <Header/>

            <div className="PageContainer">
                <img src="images.jfif" />
                <p>Page Not Found</p>
            </div>
        </>
    )
}