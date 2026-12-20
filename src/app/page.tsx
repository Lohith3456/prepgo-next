import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BookOpen, Globe, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-6xl mb-6">
              Your Gateway to <span className="text-accent">Global Education</span>
            </h1>
            <p className="text-lg text-primary-foreground/90 mb-10 leading-relaxed">
              Master your exams and navigate your study abroad journey with Prep Go Next 259's expert tools and personalized guidance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/journey">Start Your Journey</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10" asChild>
                <Link href="/exams">Browse Exams</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-accent/10 skew-x-12 transform origin-top-right hidden lg:block" />
      </section>

      {/* Services Overview */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Everything You Need to Succeed</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From the first day of prep to the day you step onto campus, we're here to help you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="p-3 w-fit rounded-lg bg-secondary mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Exam Hub</CardTitle>
              <CardDescription>Comprehensive materials for IELTS, PTE, TOEFL, and GRE.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Practice Tests</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Expert Video Lessons</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Performance Analytics</li>
              </ul>
              <Button variant="link" className="p-0 text-primary group-hover:text-accent font-semibold" asChild>
                <Link href="/exams">Explore Materials <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="p-3 w-fit rounded-lg bg-secondary mb-4">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Study Abroad Journey</CardTitle>
              <CardDescription>Interactive step-by-step roadmap for your international career.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Country Selection Guide</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> University Matchmaking</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Visa Assistance</li>
              </ul>
              <Button variant="link" className="p-0 text-primary group-hover:text-accent font-semibold" asChild>
                <Link href="/journey">Begin Roadmap <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="p-3 w-fit rounded-lg bg-secondary mb-4">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>AI Study Planner</CardTitle>
              <CardDescription>Get a personalized schedule tailored to your goals and pace.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Dynamic Schedules</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Focus Area Identification</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Weekly Progress Tracking</li>
              </ul>
              <Button variant="link" className="p-0 text-primary group-hover:text-accent font-semibold" asChild>
                <Link href="/study-plan">Generate Plan <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-8">Need Expert Help?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Our education coordinators are available for a 10-minute discovery call to discuss your aspirations and how Prep Go Next 259 can help.
          </p>
          <Button size="lg" asChild>
            <Link href="/coordinator">Book a Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}