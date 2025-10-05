import React from "react";
import './DescriptionBox.css'
export default function DescriptionBox(){
    return(
        <div className="descriptionbox">
            <div className="descriptionbox-navigator">
                <div className="descriptionbox-nav-box">Description</div>
                <div className="descriptionbox-nav-box fade">Reviews (122)</div>
            </div>
            <div className="descriptionbox-description">
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. In laborum consequatur libero dolorum ad, enim recusandae alias, repudiandae nostrum aliquam illo deleniti distinctio ipsum voluptatum sint cum! Illo vitae perspiciatis optio porro ad sunt quisquam earum eius odio. Consectetur aut quidem accusamus explicabo adipisci dicta harum laborum officia sequi sint!</p>
                <p>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quisquam, dolorem natus! Harum commodi iusto sequi et deserunt autem esse, eum nemo, modi, aut alias repellendus est neque velit a cumque.
                </p>
            </div>
        </div>
    )
}