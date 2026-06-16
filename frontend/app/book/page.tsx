'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpenIcon } from '@heroicons/react/24/solid';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import MainHeader from '@/components/layout/MainHeader';
import SolutionsBar from '@/components/layout/SolutionsBar';
import MainSidebar, { getMainSidebarWidth } from '@/components/layout/MainSidebar';
import { getMainSidebarNavSections } from '@/components/layout/mainSidebarNav';
import { allCourses } from '@/Data/data';
import ContentsSidebar from '@/components/layout/ContentsSidebar';
import Footer from '@/components/layout/Footer';

export default function Book({ courseId = 1 }) {
  const [theme, setTheme] = useState('light');
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentLessonId, setCurrentLessonId] = useState(null);

  const router = useRouter();
  const course = allCourses[courseId];
  const isDark = theme === 'dark';

  const navSections = getMainSidebarNavSections('/book');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const storedTheme = window.localStorage?.getItem('ll-theme');
      if (storedTheme === 'dark' || storedTheme === 'light') {
        setTheme(storedTheme);
      }
    } catch {
      // ignore storage read issues
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.theme = theme;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage?.setItem('ll-theme', theme);
      } catch {
        // ignore storage write issues
      }
    }
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mediaQuery.matches);
    update();
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', update);
      return () => mediaQuery.removeEventListener('change', update);
    }
    mediaQuery.addListener(update);
    return () => mediaQuery.removeListener(update);
  }, []);

  useEffect(() => {
    setIsSidebarOpen(isDesktop);
  }, [isDesktop]);

  const lessons = useMemo(() => {
    if (!course?.chapters) return [];
    return course.chapters.flatMap((chapter) => chapter.lessons || []);
  }, [course]);

  const featuredLessons = useMemo(() => {
    const fallbackImages = [
      '/images/Poster1.jpg',
      '/images/Poster3.jpg',
      '/images/Poster5.jpg',
      '/images/Poster7.jpg',
      '/images/Poster8.jpg',
      '/images/Poster9.jpg',
    ];
    const showcaseThemes = [
      {
        rail: 'from-[#ef8c5a] via-[#df6d5f] to-[#8d3165]',
        panel: 'from-[#f3c856] to-[#f09a5f]',
        chip: 'bg-transparent text-[#3b3442]',
        button: 'bg-[#b12a8b] hover:bg-[#981f77]',
      },
      {
        rail: 'from-[#f4c857] via-[#ef8f59] to-[#8a2b60]',
        panel: 'from-[#f2c553] to-[#ee8f61]',
        chip: 'bg-transparent text-[#3b3442]',
        button: 'bg-[#8c2f96] hover:bg-[#74257d]',
      },
      {
        rail: 'from-[#f3a960] via-[#d3646f] to-[#6d2d78]',
        panel: 'from-[#f5c76a] to-[#e88672]',
        chip: 'bg-transparent text-[#3b3442]',
        button: 'bg-[#a72676] hover:bg-[#8a1f60]',
      },
    ];

    return lessons.slice(0, 5).map((lesson, index) => ({
      id: lesson.id,
      title: lesson.title,
      subtitle: `A course by ${course?.instructor || 'LinkedIn Learning'}`,
      description:
        lesson.description ||
        'Build practical skills with concise guidance and a lesson path you can finish in one sitting.',
      image: lesson.studyMaterials?.[0] || fallbackImages[index % fallbackImages.length],
      badge: index % 2 === 0 ? 'Best seller' : 'New',
      learners: `${(133854 + index * 2187).toLocaleString('en-US')}`,
      rating: `${95 - index}% (${(2.65 - index * 0.11).toFixed(2)}K)`,
      pill: 'Free with Plus',
      ratingValue: (4.8 - index * 0.1).toFixed(1),
      price: `${520 + index * 35}`,
      theme: showcaseThemes[index % showcaseThemes.length],
    }));
  }, [course, lessons]);

  const heroSpotlight = useMemo(() => {
    const activeLesson =
      lessons.find((lesson) => lesson.id === currentLessonId) ||
      lessons[0];

    if (!activeLesson) return null;

    return {
      title: activeLesson.title,
      description:
        activeLesson.description ||
        'Follow a polished lesson flow with practical examples, guided walkthroughs, and quick wins you can apply right away.',
      image:
        activeLesson.studyMaterials?.[0] ||
        featuredLessons[0]?.image ||
        '/images/Poster1.jpg',
      eyebrow: course?.category || 'Featured lesson',
      meta: `${course?.instructor || 'LinkedIn Learning'} • ${lessons.length} lessons`,
    };
  }, [course, currentLessonId, featuredLessons, lessons]);

  useEffect(() => {
    if (!lessons.length) return;
    if (!lessons.some((lesson) => lesson.id === currentLessonId)) {
      setCurrentLessonId(lessons[0].id);
    }
  }, [lessons, currentLessonId]);

  const handleNavigate = (href) => {
    if (!href) return;
    router.push(href);
  };

  const desktopNavWidth = isDesktop ? getMainSidebarWidth({ isCollapsed: isNavCollapsed }) : 0;

  return (
    <div className={`flex min-h-screen flex-col ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#f3f4f3] text-slate-900'}`}>
      <div className="sticky top-0 z-40 flex flex-col">
        <MainHeader
          onOpenMobileNav={() => setIsSidebarOpen(true)}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        />
        <SolutionsBar theme={theme} />
      </div>

      <div
        className="flex min-h-0 flex-1 overflow-hidden"
        style={{ paddingLeft: desktopNavWidth }}
      >
        <div>
          <MainSidebar
            navSections={navSections}
            isCollapsed={isNavCollapsed}
            onToggleCollapse={() => setIsNavCollapsed((prev) => !prev)}
            theme={theme}
            onNavigate={handleNavigate}
          />
        </div>

        <div className={`flex min-h-0 flex-1 overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-[#eff3f2]'}`}>
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto">
              <main className="space-y-4 px-0 py-0 sm:px-0 lg:px-0 lg:py-0">
                {!isDesktop && (
                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2f343d] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(15,23,42,0.18)]"
                  >
                    <BookOpenIcon className="h-4 w-4" />
                    Open contents
                  </button>
                )}

                {heroSpotlight && (
                  <section className="relative overflow-hidden rounded-[10px] border border-black/10 bg-slate-950 shadow-[0_24px_50px_rgba(15,23,42,0.16)]">
                    <img
                      src={heroSpotlight.image}
                      alt={heroSpotlight.title}
                      className="h-[320px] w-full object-cover sm:h-[280px] lg:h-[500px]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.14)_0%,rgba(15,23,42,0.2)_24%,rgba(15,23,42,0.72)_100%)]" />
                    
                  </section>
                )}

                <section className="pl-3 sm:pl-4 lg:pl-5">
                  <Swiper
                    spaceBetween={12}
                    slidesPerView={1.15}
                    breakpoints={{
                      640: { slidesPerView: 2.2, spaceBetween: 12 },
                      1024: { slidesPerView: 6, spaceBetween: 12 },
                      1440: { slidesPerView: 6, spaceBetween: 12 },
                    }}
                    className="ui5-strip-swiper"
                  >
                    {featuredLessons.map((lesson) => (
                      <SwiperSlide key={`featured-strip-${lesson.id}`} className="!h-auto">
                        <article className="group relative my-3 w-full overflow-hidden rounded-[14px] border border-black/10 bg-slate-900 text-white shadow-[0_18px_34px_rgba(15,23,42,0.12)]">
                          <img
                            src={lesson.image}
                            alt={lesson.title}
                            className="h-[360px] w-full object-cover transition duration-300 group-hover:scale-[1.03] lg:h-[490px]"
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.08)_0%,rgba(15,23,42,0.18)_30%,rgba(15,23,42,0.82)_100%)]" />
                          <div className="absolute inset-x-0 bottom-0 space-y-2 px-4 pb-4">
                            <h3 className="line-clamp-2 text-lg font-semibold leading-tight">{lesson.title}</h3>
                            <div className="flex items-center justify-between text-xs text-white/80">
                              <span>{lesson.rating.split(' ')[0]}</span>
                              <span>{lesson.pill}</span>
                            </div>
                          </div>
                        </article>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </section>

                <section className="grid items-start gap-3 lg:grid-cols-[440px_minmax(0,1fr)] xl:grid-cols-[550px_minmax(0,1fr)]">
                  <div className="hidden min-h-0 overflow-hidden rounded-r-[16px] border border-black/10 bg-[#2f3640] shadow-[0_20px_40px_rgba(15,23,42,0.14)] lg:sticky lg:top-[6.5rem] lg:block lg:h-[calc(100vh-7rem)]">
                    <div className="h-full min-h-0">
                      <ContentsSidebar
                        course={course}
                        currentLessonId={currentLessonId}
                        onSelectLesson={setCurrentLessonId}
                        onClose={() => setIsSidebarOpen(false)}
                        showCloseButton={false}
                        theme="dark"
                      />
                    </div>
                  </div>

                  <section className="">
                    {featuredLessons.slice(0, 4).map((lesson, index) => {
                      const isActive = lesson.id === currentLessonId;

                      return (
                        <article
                          key={lesson.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setCurrentLessonId(lesson.id)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              setCurrentLessonId(lesson.id);
                            }
                          }}
                          className={`space-y-5 pr-2 sm:pr-3 lg:pr-4group relative overflow-hidden rounded-[20px] border transition duration-300 lg:pr-4 mb-4 mr-4 ${
                            isDark
                              ? 'border-white/10 bg-[#f8f4f0] text-slate-900'
                              : 'border-black/10 bg-[#fbf7f3] text-slate-900'
                          } ${isActive ? 'shadow-[0_24px_48px_rgba(88,28,135,0.18)]' : 'shadow-[0_16px_34px_rgba(15,23,42,0.1)] hover:-translate-y-1'}`}
                        >
                          <div className={`absolute inset-y-0 left-0 hidden w-[42%] bg-gradient-to-b ${lesson.theme.rail} lg:block`} />
                          <div className={`absolute left-0 top-0 hidden h-[150px] w-[31%] bg-gradient-to-r ${lesson.theme.panel} lg:block`} />
                          <div className="absolute bottom-[-18%] right-[20%] text-[10rem] font-black italic leading-none text-[#2f2644]/[0.04]">
                            ai
                          </div>

                          <div className="relative grid gap-6 p-4 sm:p-5 lg:min-h-[560px] lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10 lg:p-8 xl:min-h-[750px] xl:grid-cols-[340px_minmax(0,1fr)] xl:p-10">
                            <div className="relative flex items-center justify-center self-center lg:justify-start">
                              <div className="absolute inset-x-[12%] top-[10%] hidden h-[70%] rounded-[22px] bg-black/18 blur-3xl lg:block" />
                              <div className="relative z-10 overflow-hidden rounded-[4px] bg-[#20171f] shadow-[0_18px_30px_rgba(15,23,42,0.34)] lg:ml-2 sm:w-[500px] w-[500px] lg:w-[500px] xl:w-[500px]">
                                <img
                                  src={lesson.image}
                                  alt={lesson.title}
                                  className="h-[340px] w-full object-cover object-[55%_18%] sm:h-[360px] lg:h-[460px] xl:h-[520px]"
                                />
                                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,10,0.28)_0%,rgba(8,8,10,0.18)_26%,rgba(8,8,10,0.34)_48%,rgba(8,8,10,0.74)_100%)]" />
                                <div className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-24">
                                  <p className="text-[11px] text-white/45">
                                    {course?.instructor || 'LinkedIn Learning'}
                                  </p>
                                  <h3 className="mt-3 text-[2.3rem] font-black uppercase leading-[0.88] tracking-[0.01em] text-white sm:text-[2.5rem]">
                                    {lesson.title.split(' ').slice(0, 2).join(' ')}
                                    <br />
                                    {lesson.title.split(' ').slice(2, 4).join(' ') || 'LESSON'}
                                  </h3>
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-col justify-center self-center space-y-5 lg:space-y-6 px-50">
                              <div className="flex flex-wrap items-center gap-3 ">
                                <span className={`inline-flex px-0 py-0 text-[10px] font-semibold uppercase tracking-[0.34em] ${lesson.theme.chip}`}>
                                  {lesson.badge}
                                </span>
                                <span className="text-xs text-slate-400">
                                  {course?.duration || '1h 3m'}
                                </span>
                              </div>

                              <div className="max-w-[720px] space-y-4">
                                <div className="space-y-1.5">
                                  <p className="text-[10px] uppercase tracking-[0.28em] text-slate-400">
                                    {lesson.subtitle}
                                  </p>
                                  <h3 className="max-w-[13ch] font-serif text-[2.15rem] font-semibold leading-[1.02] sm:text-[2.55rem] xl:text-[3rem]">
                                    {lesson.title}
                                  </h3>
                                  <p className="font-serif text-lg italic text-slate-600">
                                    (Structured practical walkthrough)
                                  </p>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                  <div className="flex gap-1 text-[#ee8b2f]">
                                    {Array.from({ length: 5 }).map((_, starIndex) => (
                                      <span key={`${lesson.id}-star-${starIndex}`}>★</span>
                                    ))}
                                  </div>
                                  <span className="text-slate-600">
                                    {lesson.ratingValue} / 5.0
                                  </span>
                                </div>
                                <p className="max-w-[680px] text-base leading-8 text-slate-600">
                                  {lesson.description}
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-black/10 py-5">
                                <div>
                                  <p className="text-[10px] uppercase tracking-[0.26em] text-slate-400">
                                    Price
                                  </p>
                                  <p className="mt-2 font-serif text-4xl font-semibold leading-none text-[#2a1721]">
                                    {lesson.price}
                                    <span className="ml-1 text-xl text-slate-500">LKR</span>
                                  </p>
                                </div>
                                <div className="space-y-1 text-base text-slate-500">
                                  <p>{lesson.learners} learners enrolled</p>
                                  <p>{lesson.rating} recommended</p>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-3">
                                <button
                                  type="button"
                                  className={`inline-flex min-w-[140px] items-center justify-center rounded-[4px] px-6 py-3 text-sm font-semibold text-white transition ${lesson.theme.button}`}
                                >
                                  Buy now
                                </button>
                                <button
                                  type="button"
                                  className="inline-flex min-w-[140px] items-center justify-center rounded-[4px] border border-black/10 bg-white/75 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
                                >
                                  Preview
                                </button>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                    <Footer />
                  </section>
                  
                </section>
              </main>
            </div>
          </div>
        </div>
      </div>

      {!isDesktop && (
        <>
          <div
            className={`fixed inset-0 z-50 bg-slate-950/55 transition-opacity duration-300 ${
              isSidebarOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            }`}
            onClick={() => setIsSidebarOpen(false)}
          />
          <div
            className={`fixed bottom-0 left-0 top-0 z-[60] w-[520px] max-w-[94%] transform transition-transform duration-300 ${
              isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <ContentsSidebar
              course={course}
              currentLessonId={currentLessonId}
              onSelectLesson={(lessonId) => {
                setCurrentLessonId(lessonId);
                setIsSidebarOpen(false);
              }}
              onClose={() => setIsSidebarOpen(false)}
              theme="dark"
            />
          </div>
        </>
      )}

      <style jsx global>{`
        .ui5-strip-swiper .swiper-slide {
          display: flex;
          height: auto;
        }
      `}</style>
    </div>
  );
}
