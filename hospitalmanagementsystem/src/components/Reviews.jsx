import "./Reviews.css";
function Reviews(){
    return(
        <section className="reviews-section">
            <h1> Happy Patients</h1>
            <p className="review-text">
                Trusted by thousand patients across India
            </p>
            <div className="review-container">
                <div className="review-card">
                    <h3>priya sharma</h3>
                    <p> Excellent doctors and caring staff.
            The treatment was very smooth and professional.</p>
                </div>
                <div className="review-card">
                    <h3>Rahul Verma</h3>
                    <p> Clean hospital environment and quick emergency service.
           Highly recommended. </p>
            </div>
            <div className="review-card">
                <h3> Anjali Mehta</h3>
                <p>Doctors explained everything clearly and treated
            patients with great care.</p>
</div>
<div className="review-card">
    <h3>Aman Khan</h3>
    <p>Very supportive staff and advanced medical facilities.
            Great experience overall.</p>
</div>
            </div>
        </section>
    );
}
export default Reviews;