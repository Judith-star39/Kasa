import "../styles/banner.css";

export default function Banner ()  {
  return (
    <section className="main-content">
        <div className="banner-img">
            <img src={`${import.meta.env.BASE_URL}bannerImg.png`} alt="accueil" />
            <div className="banner-text">
                <h1>Chez vous, partout et ailleurs</h1>
            </div>
        </div>
    </section>
  )


}

