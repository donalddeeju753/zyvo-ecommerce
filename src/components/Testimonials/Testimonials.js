import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { HiStar } from "react-icons/hi2";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";
import { motion } from "framer-motion";
import testimonials from "../../data/testimonials";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container">
        <div className="section-head" style={{ justifyContent: "center", textAlign: "center" }}>
          <div style={{ margin: "0 auto" }}>
            <span className="section-eyebrow" style={{ justifyContent: "center" }}>
              Testimonials
            </span>
            <h2 className="section-title">Loved by Thousands of Shoppers</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Real reviews from real customers across the ZYVO community.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="testimonials__carousel-wrap"
        >
          <button className="testi-nav testi-nav--prev" aria-label="Previous testimonial">
            <HiOutlineChevronLeft />
          </button>
          <button className="testi-nav testi-nav--next" aria-label="Next testimonial">
            <HiOutlineChevronRight />
          </button>

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            slidesPerView={1}
            spaceBetween={24}
            loop
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={{ prevEl: ".testi-nav--prev", nextEl: ".testi-nav--next" }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1100: { slidesPerView: 3 },
            }}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="testi-card">
                  <div className="testi-card__stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <HiStar key={i} className={i < t.rating ? "star-filled" : "star-empty"} />
                    ))}
                  </div>
                  <p className="testi-card__review">"{t.review}"</p>
                  <div className="testi-card__footer">
                    <img src={t.avatar} alt={t.name} loading="lazy" />
                    <div>
                      <h4>{t.name}</h4>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
