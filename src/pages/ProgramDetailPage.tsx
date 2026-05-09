import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import MinimalHeader from "@/components/MinimalHeader";
import Footer from "@/components/Footer";
import ProgramGallery from "@/components/ProgramGallery";
import { getPrevNext, getProgramBySlug } from "@/utils/programs";

export default function ProgramDetailPage() {
  const { slug } = useParams();
  const program = getProgramBySlug(slug);

  useEffect(() => {
    const base = "Abhinav Parkour Academy";
    document.title = program ? `${program.title} | ${base}` : `Program | ${base}`;
  }, [program]);

  if (!program) {
    return (
      <div className="min-h-screen bg-brand-dark">
        <MinimalHeader />
        <main className="container mx-auto px-4 pt-28 pb-20">
          <div className="max-w-2xl mx-auto rounded-2xl border border-white/10 bg-brand-dark2 p-8">
            <div className="text-2xl font-bold text-brand-text">Program not found</div>
            <p className="mt-2 text-brand-text/80">The program you’re looking for doesn’t exist.</p>
            <div className="mt-6">
              <Link
                to="/#programs"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-brand-peach text-brand-peach hover:bg-brand-peach hover:text-brand-dark transition font-bold"
              >
                <ArrowLeft className="h-5 w-5" />
                Back to Programs
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { prev, next } = getPrevNext(program.slug);

  return (
    <div className="min-h-screen bg-brand-dark">
      <MinimalHeader />
      <main className="pt-20">
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0">
            <img src={program.heroImage.src} alt={program.heroImage.alt} className="w-full h-full object-cover opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-brand-dark" />
          </div>
          <div className="relative container mx-auto px-4 pt-14 pb-12 md:pt-20 md:pb-14">
            <div className="max-w-3xl">
              <Link
                to="/#programs"
                className="inline-flex items-center gap-2 text-brand-text/80 hover:text-brand-peach transition"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Programs
              </Link>
              <h1 className="mt-4 text-4xl md:text-5xl font-bold text-white leading-[1.05]">{program.title}</h1>
              <p className="mt-3 text-lg md:text-xl text-brand-text/90">{program.tagline}</p>
              <p className="mt-4 text-brand-text/80 max-w-2xl">{program.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {program.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-brand-text text-sm"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <div className="text-2xl font-bold text-white">Gallery</div>
              <p className="mt-2 text-brand-text/80">A peek into how the sessions feel inside the academy.</p>
              <div className="mt-5">
                <ProgramGallery images={program.gallery} />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-brand-dark2 p-6">
                <div className="text-xl font-bold text-white">What you’ll do</div>
                <ul className="mt-4 space-y-3 text-brand-text/80">
                  {program.includes.map((i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-brand-peach flex-shrink-0" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 text-xl font-bold text-white">Best for</div>
                <ul className="mt-4 space-y-3 text-brand-text/80">
                  {program.suitableFor.map((s) => (
                    <li key={s} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-white/30 flex-shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex gap-3">
                  <a
                    href={`https://wa.me/919032174966?text=${encodeURIComponent(
                      `Hi, I'd like to book a trial session for ${program.title} at Abhinav Parkour Academy`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center px-5 py-3 rounded-full bg-brand-peach text-brand-dark font-bold hover:brightness-110 transition"
                  >
                    Book Trial
                  </a>
                  <Link
                    to="/#contact"
                    className="flex-1 text-center px-5 py-3 rounded-full border border-white/10 text-brand-text hover:bg-white/5 transition font-semibold"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-16">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5 md:p-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <Link
              to={`/programs/${prev.slug}`}
              className="inline-flex items-center gap-2 text-brand-text/80 hover:text-brand-peach transition"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="font-semibold">{prev.title}</span>
            </Link>
            <Link
              to={`/programs/${next.slug}`}
              className="inline-flex items-center gap-2 text-brand-text/80 hover:text-brand-peach transition md:justify-end"
            >
              <span className="font-semibold">{next.title}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

