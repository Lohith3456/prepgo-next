"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle2, Globe, GraduationCap, FileText, Send, UserCircle, Lock, Sparkles, ArrowRight, CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';

const JOURNEY_STEPS = [
  {
    id: 'country',
    title: 'Country Selection',
    icon: Globe,
    description: 'Choose your ideal destination based on course, budget, and post-study work opportunities.',
    content: 'Our research indicates that USA remains top for STEM, while Germany offers excellent value for engineering. UK is preferred for its 1-year Master programs.'
  },
  {
    id: 'exam',
    title: 'Exam Preparation',
    icon: FileText,
    description: 'Complete your language proficiency (IELTS/TOEFL) and standardized tests (GRE/GMAT).',
    content: 'Most top-tier universities require an IELTS score of 7.0+ or TOEFL 100+. GRE is highly recommended for US Graduate applications.'
  },
  {
    id: 'university',
    title: 'University Selection',
    icon: GraduationCap,
    description: 'Shortlist universities based on ranking, faculty, and research opportunities.',
    content: 'We suggest choosing 2 ambitious, 3 moderate, and 2 safe options to maximize your chances of success.'
  }
];

export default function JourneyPlanner() {
  const [step, setStep] = useState<'survey' | 'results'>('survey');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('results');
  };

  if (step === 'survey') {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-accent text-accent-foreground px-3 py-1">Personalized Discovery</Badge>
            <h1 className="text-4xl font-bold tracking-tight text-primary mb-4">Find Your Perfect Path</h1>
            <p className="text-muted-foreground text-lg">Answer a few questions to generate your custom abroad study roadmap.</p>
          </div>

          <Card className="border-t-4 border-t-accent shadow-xl">
            <form onSubmit={handleSurveySubmit}>
              <CardContent className="pt-8 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="destination">What is your dream destination?</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usa">USA</SelectItem>
                      <SelectItem value="uk">UK</SelectItem>
                      <SelectItem value="canada">Canada</SelectItem>
                      <SelectItem value="australia">Australia</SelectItem>
                      <SelectItem value="germany">Germany</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="degree">Level of Study</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Degree" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                      <SelectItem value="masters">Master's Degree</SelectItem>
                      <SelectItem value="phd">PhD / Research</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="major">Field of Interest</Label>
                  <Input id="major" placeholder="e.g. Computer Science, Business Analytics" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Annual Tuition Budget (USD)</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Budget Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">$10k - $20k</SelectItem>
                      <SelectItem value="mid">$20k - $40k</SelectItem>
                      <SelectItem value="high">$40k+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full h-12 text-lg group">
                  View My Shortlisted Journey <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 relative">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-primary mb-2">Your Personalized Roadmap</h1>
        <p className="text-muted-foreground">Based on your preferences, here is your step-by-step guide.</p>
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Results with conditional blur */}
        <div className={cn("space-y-8 transition-all duration-500", !isSubscribed && "blur-md pointer-events-none select-none grayscale")}>
          {JOURNEY_STEPS.map((s, idx) => (
            <Card key={s.id} className="relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-primary">
                  <s.icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle>Step {idx + 1}: {s.title}</CardTitle>
                  <CardDescription>{s.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{s.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Paywall Overlay */}
        {!isSubscribed && (
          <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
            <Card className="max-w-md w-full shadow-2xl border-2 border-accent/50 animate-in fade-in zoom-in-95 duration-500">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Lock className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-2xl">Unlock Your Full Roadmap</CardTitle>
                <CardDescription>Get expert guidance, university shortlists, and visa checklists tailored for you.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 text-sm">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <span>AI-Powered University Matching</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span>Step-by-step Visa Document Checklist</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 text-sm">
                  <CreditCard className="h-5 w-5 text-accent" />
                  <span>Exclusive Scholarship Opportunities</span>
                </div>
                
                <div className="pt-4 text-center">
                  <div className="text-3xl font-bold text-primary">$19<span className="text-sm font-normal text-muted-foreground">/one-time</span></div>
                  <p className="text-xs text-muted-foreground mt-1">Join 5,000+ students studying abroad this year</p>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button className="w-full h-12 text-lg" onClick={() => setIsSubscribed(true)}>
                  Subscribe to Unlock
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setStep('survey')}>
                  Back to Survey
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </div>

      {isSubscribed && (
        <div className="mt-12 text-center">
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 mb-4 px-4 py-1">
            <Sparkles className="h-3 w-3 mr-1" /> Premium Plan Active
          </Badge>
          <div className="flex justify-center gap-4">
            <Button variant="outline" asChild>
              <a href="/coordinator">Chat with an Expert</a>
            </Button>
            <Button>Download Full Guide (PDF)</Button>
          </div>
        </div>
      )}
    </div>
  );
}
