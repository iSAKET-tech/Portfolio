import { useState } from "react";
import { FiArrowRight, FiArrowLeft, FiMessageSquare } from "react-icons/fi";
import "../Components.css"

const testimonial = [

    {
        id: 1,
        name: "Ram Verma",
        role: "CEO",
        comapny: "Abc Foods",
        statement: "Working with him was a game changer for our brand. The website looks premium and our customers love how easy it is to navigate.",
        image: ""
    },
    {
        id: 2,
        name: "Priya Sharma",
        role: "Founder",
        comapny: "Bloom Fitness",
        statement: "He understood our vision from day one. The landing page he built increased our sign-ups by almost 40% in the first month.",
        image: ""
    },
    {
        id: 3,
        name: "Arjun Mehta",
        role: "Marketing Head",
        comapny: "NovaTech Solutions",
        statement: "Extremely professional and responsive. He delivered the redesign ahead of schedule and it exceeded every expectation we had.",
        image: ""
    },
    {
        id: 4,
        name: "Sneha Kapoor",
        role: "Owner",
        comapny: "Sneha's Bakery",
        statement: "I run a small business and had no idea where to start online. He made the entire process simple and the final site was beautiful.",
        image: ""
    },
    {
        id: 5,
        name: "Karan Malhotra",
        role: "Co-Founder",
        comapny: "Urban Nest Interiors",
        statement: "The attention to detail was incredible. Every section of the website feels intentional, clean, and true to our brand identity.",
        image: ""
    },
    {
        id: 6,
        name: "Ananya Iyer",
        role: "Operations Manager",
        comapny: "GreenLeaf Organics",
        statement: "Fast communication, great design sense, and he actually listens to feedback. Couldn't have asked for a better experience.",
        image: ""
    },
    {
        id: 7,
        name: "Vikram Rao",
        role: "Director",
        comapny: "Rao & Associates",
        statement: "Our old site looked outdated for years. He gave it a complete modern makeover and clients constantly compliment it now.",
        image: ""
    },


]

function Review(){

    const [ currentIndex, setCurrentIndex ] = useState(0)

    const goToNextReview = () => {
        if (currentIndex < testimonial.length -1)
            setCurrentIndex(currentIndex + 1)
        
    }

     const goToPrevReview = () => {
        if (currentIndex > 0)
            setCurrentIndex(currentIndex - 1)
        
    }

    return(
        <section className="review" id="review">
            <div className="review-container">
                <div className="review-header">
                    <span className="review-badge"> ✨ REVIEWS </span>
                    <h2 className="review-title"> What Clients Say
                        <span className="review-line"></span>
                    </h2>
                </div>
            </div>

            <div className="review-slider">
                <div className="review-leftArrow"> 
                    <button onClick={goToPrevReview} 
                    disabled= { currentIndex === 0}>
                         <FiArrowLeft />
                          </button> 
                </div>
                <div className="review-veiwpoint">
                    <div className="review-grid"  style={{ "--index": currentIndex }}>
                        {testimonial.map ((tests) => (
                            <div key={tests.id}
                            className="review-card"
                            >
                                <div className="review-statement">{tests.statement}</div>
                                <div className="review-image">{tests.image}</div>
                                <h2 className="review-name">{tests.name}</h2>
                                <div className="review-company">{tests.comapny}</div>
                                <div className="review-role">{tests.role}</div>
                            </div>
                        ))

                        }
                    </div>
                </div>
                <div className="review-rightArrow">
                    <button onClick={ goToNextReview} 
                    disabled ={ currentIndex === testimonial.length - 1}>  
                        <FiArrowRight /> 
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Review