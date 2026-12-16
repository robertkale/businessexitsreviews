import { motion } from 'framer-motion';
import { Star, ArrowRight, Play } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { GoogleReviewsWidget } from '@/components/GoogleReviewsWidget';
import { featuredTestimonials, videoTestimonials, stats } from '@/data/testimonials';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-24 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,rgba(30,38,109,0.02)_0%,transparent_100%)] pointer-events-none" />
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="container mx-auto max-w-4xl text-center relative z-10"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-primary mb-6"
            >
              Trusted by business owners who've sold.
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-foreground/80 mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              Real reviews from real owners. See why founders of $2M–$60M revenue companies choose
              Business Exits to guide the most important transaction of their lives.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <a
                href="https://businessexits.com/page-y/"
                className="inline-flex items-center justify-center h-12 px-8 font-bold text-[14px] tracking-wide uppercase text-accent bg-transparent border-[1.5px] border-accent rounded-[5px] hover:bg-accent hover:text-white transition-all duration-300 shadow-sm hover:shadow"
              >
                Get Your Free Valuation
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="container mx-auto max-w-5xl mt-20 sm:mt-24 pt-10 border-t border-gray-100"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
              {stats.map((stat, i) => (
                <div key={i} className="pt-8 sm:pt-0 px-4">
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm sm:text-base font-medium text-foreground/70">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Video Testimonials */}
        <section className="py-24 bg-gray-50/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              className="text-center mb-14"
            >
              <div className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-3">
                Video Testimonials
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary mb-4">
                Hear from owners who've sold.
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Founders share their experience working with the Business Exits team.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8"
            >
              {videoTestimonials.map((v, i) => (
                <motion.a
                  key={i}
                  variants={fadeInUp}
                  href={v.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden rounded-[5px] border border-gray-100 bg-black shadow-[0_4px_20px_-6px_rgba(0,0,0,0.1)] hover:shadow-[0_12px_40px_-8px_rgba(30,38,109,0.25)] transition-all duration-500"
                >
                  <div className="aspect-video w-full overflow-hidden bg-gray-900">
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 group-hover:bg-accent flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
                      <Play
                        className="w-7 h-7 sm:w-8 sm:h-8 text-accent group-hover:text-white ml-1 transition-colors"
                        fill="currentColor"
                      />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                    <div className="text-white font-bold text-lg sm:text-xl mb-1">{v.name}</div>
                    <div className="text-white/80 text-sm">{v.title}</div>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Written Testimonials (compact, with photos) */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              className="text-center mb-14"
            >
              <div className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-3">
                Client Stories
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary mb-4">
                In their own words.
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
            >
              {featuredTestimonials.map((t, i) => (
                <motion.article
                  key={i}
                  variants={fadeInUp}
                  className="bg-white rounded-[5px] p-7 sm:p-8 border border-gray-100 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_-8px_rgba(30,38,109,0.15)] transition-shadow duration-300 flex flex-col h-full"
                >
                  <div className="flex gap-1 mb-5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-[15px] sm:text-base leading-[1.75] text-foreground/90 mb-7 flex-1">
                    {t.quote}
                  </p>
                  <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
                    {t.photo ? (
                      <img
                        src={t.photo}
                        alt={t.name}
                        loading="lazy"
                        className="w-12 h-12 rounded-full object-cover border border-gray-100"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center">
                        <span className="text-primary font-bold">{t.name.charAt(0)}</span>
                      </div>
                    )}
                    <div>
                      <div className="font-bold text-primary leading-tight">{t.name}</div>
                      {t.company && (
                        <div className="text-sm font-medium text-muted-foreground">{t.company}</div>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Google Reviews Widget */}
        <section className="py-24 bg-gray-50/40 border-t border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <GoogleReviewsWidget />
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-24 bg-primary text-white text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-6">
                Ready to start your exit?
              </h2>
              <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                Get a confidential valuation from our specialists in business sales.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a
                  href="https://businessexits.com/page-y/"
                  className="w-full sm:w-auto inline-flex items-center justify-center h-14 px-8 font-bold text-[14px] tracking-wide uppercase text-white bg-transparent border-[1.5px] border-white rounded-[5px] hover:bg-white hover:text-primary transition-all duration-300"
                >
                  Get Your Free Valuation
                </a>
                <a
                  href="https://businessexits.com/contact/"
                  className="w-full sm:w-auto inline-flex items-center justify-center text-white/90 hover:text-white font-medium text-lg transition-colors group"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
