import {Bookmark} from 'lucide-react';

function Card(props) {
    return (
        <div className="card">
            <div className="top">
                <img src={props.brandLogo} alt="logo" />
                <div className="icon">save<Bookmark size={16} /></div>
            </div>
            <div className="middle">
                <div className="comp">
                    <h3>{props.companyName}</h3>
                    <p>{props.daysAgo}</p>
                </div>
                <div className="post">
                    <h3>{props.post}</h3>
                </div>
                <div className="btn">
                    <p>{props.time}</p>
                    <p>senior level</p>
                </div>
            </div>
            <div className="bottom">
                <div className="one">
                    <h3>{props.pay}</h3>
                    <p>{props.locaton}</p>
                </div>
                <div className="two">
                    <button>Apply now</button>
                </div>
            </div>
        </div>
    );
}

export default Card;