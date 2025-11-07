import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
  
  return (
    <div className="card">
      <div>
        <div className="top">
          <img
            src={props.brandLogo}
            alt=""
          />
          <button>
            save <Bookmark size={10} />
          </button>
        </div>

        <div className="center">
          <h3>
            {props.company} <span>5 days ago</span>
          </h3>

          <h2>{props.postName}</h2>

          <div className="tag">
            <h4>Part time</h4>
            <h4>senior level</h4>
          </div>
        </div>

        <div className="bottom">
          <div>
            <h3>{props.salary}</h3>
            <p>{props.joblocation}</p>
          </div>
          <button>Apply Now</button>
        </div>

      </div>
    </div>
  )
}

export default Card;
