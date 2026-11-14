import "./subtitle.css";

export default function SubTitle({text}){
    return(
        <div data-text-animation="fade" className="sub-title-wrapper">
            <div className="sub-title-line"></div>
            <span className="sub-title-txt">{text}</span>
            <div className="sub-title-line"></div>
        </div>
    )
}