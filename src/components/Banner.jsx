import React from "react";
import Slider from "react-slick";

export default function Banner() {
  const banners = [
    {
      title: "UP T20 LEAGUE",
      desc: "Watch your favorite teams and players live in action!",
      bg: "https://via.placeholder.com/1600x600/0b1437/ffffff?text=UP+T20+League",
      players: [
        "https://via.placeholder.com/200x300/ff0000/ffffff?text=Player+1",
        "https://via.placeholder.com/200x300/ffff00/000000?text=Player+2",
        "https://via.placeholder.com/200x300/0000ff/ffffff?text=Player+3",
      ],
    },
    {
      title: "IPL 2025",
      desc: "Catch the action of the Indian Premier League live!",
      bg: "https://via.placeholder.com/1600x600/1e293b/ffffff?text=IPL+2025",
      players: [
        "https://via.placeholder.com/200x300/00ff00/000000?text=Player+1",
        "https://via.placeholder.com/200x300/ff00ff/000000?text=Player+2",
      ],
    },
    {
      title: "The Hundred",
      desc: "Fast-paced cricket entertainment at its best.",
      bg: "https://via.placeholder.com/1600x600/0f172a/ffffff?text=The+Hundred",
      players: [
        "https://via.placeholder.com/200x300/ff8800/ffffff?text=Player+1",
      ],
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
  };

  return (
    <section className="relative">
      <Slider {...settings}>
        {banners.map((banner, idx) => (
          <div key={idx}>
            <div
              className="relative h-[500px] md:h-[600px] bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url(${banner.bg})` }}
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-4">
                {banner.players.map((player, i) => (
                  <img
                    key={i}
                    src={player}
                    alt={`Player ${i + 1}`}
                    className="h-64 md:h-80 object-contain drop-shadow-2xl"
                  />
                ))}
              </div>

              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-black bg-opacity-60 p-6 md:p-8 rounded-2xl text-center max-w-xl">
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                  {banner.title}
                </h1>
                <p className="text-lg md:text-xl mb-6">{banner.desc}</p>
                <a
                  href="#"
                  className="bg-red-600 hover:bg-red-700 px-6 py-3 text-lg font-semibold rounded-xl transition"
                >
                  Watch Now!
                </a>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}