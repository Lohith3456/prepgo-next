import Link from 'next/link';
import { GraduationCap, Globe, BookOpen, Calendar, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary">Prep Go Next 259</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/exams" className="flex items-center space-x-1 hover:text-accent transition-colors">
            <BookOpen className="h-4 w-4" />
            <span>Exam Hub</span>
          </Link>
          <Link href="/journey" className="flex items-center space-x-1 hover:text-accent transition-colors">
            <Globe className="h-4 w-4" />
            <span>Abroad Journey</span>
          </Link>
          <Link href="/study-plan" className="flex items-center space-x-1 hover:text-accent transition-colors">
            <Calendar className="h-4 w-4" />
            <span>Study Plan</span>
          </Link>
          <Link href="/coordinator" className="flex items-center space-x-1 hover:text-accent transition-colors">
            <UserCheck className="h-4 w-4" />
            <span>Consultation</span>
          </Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="hidden sm:inline-flex" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/login">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
