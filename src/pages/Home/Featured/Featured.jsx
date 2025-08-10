import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import featuredImg from "../../../assets/home/featured.jpg"
import './Featured.css'

const Featured = () => {
    return (
        <div className="featured-item bg-fixed text-white pt-8 my-20">
           <SectionTitle
            subHeading="check it out" heading="Featured Item"
           ></SectionTitle> 
           <div className="md:flex justify-center items-center bg-slate-500 bg-opacity-60 pb-20 pt-12 px-36">
            <div className="md:ml-10">
                <img src={featuredImg} alt="" />
            </div>
            <div>
                <p>Aug 20,2029</p>
                <p className="uppercase">where can i get some?</p>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ad corporis incidunt consectetur molestias, enim, veniam fugiat, ea reiciendis ducimus cupiditate dolore laboriosam nihil. Nostrum aliquam nulla voluptatum debitis quod iste!Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ad corporis incidunt consectetur molestias, enim, veniam fugiat, ea reiciendis ducimus cupiditate dolore laboriosam nihil. Nostrum aliquam nulla voluptatum debitis quod iste!</p>
                <button className="btn btn-outline border-0 border-b-4 mt-4">Order Now</button>
            </div>
           </div>
        </div>
    );
};

export default Featured;