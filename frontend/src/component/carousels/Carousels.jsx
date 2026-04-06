import Carousel from "react-bootstrap/Carousel";
import "./Carousel.css";

function Carousels() {
  return (
    <Carousel   fade={false}
  indicators
  controls
  interval={2000}
  pause={false}
  className="mern-carousel"
>

      <Carousel.Item>
        <div className="slide slide-react">
          <div className="glass-card">
          
            <img src="html.png" alt="" />
          </div>
        </div>
      </Carousel.Item>
      
       <Carousel.Item>
        <div className="slide slide-mern">
          <div className="glass-card">
            <img src="CSS.png" alt="" />
          </div>
        </div>
      </Carousel.Item>
       <Carousel.Item>
        <div className="slide slide-mern">
          <div className="glass-card">
            <img src="javascript.png" alt="" />
          </div>
        </div>
      </Carousel.Item>

      <Carousel.Item>
        <div className="slide slide-node">
          <div className="glass-card">
            <img src="mongodb.png" alt="" />
          </div>
        </div>
      </Carousel.Item>

      <Carousel.Item>
        <div className="slide slide-mern">
          <div className="glass-card">
            <img src="Express.png" alt="" />
          </div>
        </div>
      </Carousel.Item>

       <Carousel.Item>
        <div className="slide slide-mern">
          <div className="glass-card">
            <img src="react.png" alt="" />
          </div>
        </div>
      </Carousel.Item>
        <Carousel.Item>
        <div className="slide slide-mern">
          <div className="glass-card">
            <img src="Node.png" alt="" />
          </div>
        </div>
      </Carousel.Item>


    </Carousel>
  );
}

export default Carousels;