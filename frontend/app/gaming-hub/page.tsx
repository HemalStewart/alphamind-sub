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
import ContentsSidebar from '@/components/layout/ContentsSidebar';
import { allCourses } from '@/Data/data';

export default function Gaming({ courseId = 1 }) {
  const [theme, setTheme] = useState('light');
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentLessonId, setCurrentLessonId] = useState(null);

  const router = useRouter();
  const course = allCourses[courseId];
  const isDark = theme === 'dark';

  const navSections = getMainSidebarNavSections('/gaming-hub');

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

                <section className="flex min-h-screen flex-col items-center justify-center bg-white text-black">
                  <h1 className="text-4xl font-bold">Gaming Hub Page</h1>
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
