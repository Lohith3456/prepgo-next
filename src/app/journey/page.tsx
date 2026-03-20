"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, Globe, GraduationCap, FileText, Send, UserCircle } from 'lucide-react';

const JOURNEY_STEPS = [
  {
    id: 'country',
    title: 'Country Selection',
    icon: Globe,
    description: 'Choose your ideal destination based on course, budget, and post-study work opportunities.',
    options: ['USA', 'UK', 'Canada', 'Australia', 'Germany'],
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
  },
  {
    id: 'application',
    title: 'Application Process',
    icon: Send,
    description: 'Prepare SOPs, LORs, and transcripts for your university applications.',
    content: 'Applications usually open 12 months before the start date. Keep track of deadlines for Early Action and Regular Decision.'
  },
  {
    id: 'visa',
    title: 'Visa Guidance',
    icon: UserCircle,
    description: 'Secure your student visa with expert assistance in document preparation and interviews.',
    content: 'The visa process varies by country. For the US (F1), you will need your I-20 form before scheduling your interview.'
  }
];

export default function JourneyPlanner() {
  const [activeStep, setActiveStep] = useState(JOURNEY_STEPS[0].id);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground px-3 py-1">Roadmap to Success</Badge>
          <h1 className="text-4xl font-bold tracking-tight text-primary mb-4">Your Abroad Study Journey</h1>
          <p className="text-muted-foreground text-lg">A progressive guide to navigating the complexities of international education.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Navigation Steps */}
          <div className="md:col-span-1 space-y-4">
            {JOURNEY_STEPS.map((step, idx) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 group flex items-start gap-3 ${
                  activeStep === step.id 
                    ? 'bg-primary text-primary-foreground border-primary shadow-md' 
                    : 'bg-card hover:border-accent hover:bg-secondary/50'
                }`}
              >
                <div className={`mt-1 rounded-full p-1.5 ${activeStep === step.id ? 'bg-accent text-primary' : 'bg-secondary text-primary'}`}>
                  <step.icon className="h-4 w-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs opacity-70 mb-0.5">Step {idx + 1}</span>
                  <span className="font-semibold text-sm leading-tight">{step.title}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Step Detail Content */}
          <div className="md:col-span-3">
            {JOURNEY_STEPS.map((step) => (
              activeStep === step.id && (
                <Card key={step.id} className="animate-in fade-in slide-in-from-right-4 duration-500 h-full">
                  <CardHeader className="border-b bg-secondary/30">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-2xl text-primary">{step.title}</CardTitle>
                        <CardDescription className="text-base mt-2">{step.description}</CardDescription>
                      </div>
                      <step.icon className="h-10 w-10 text-accent opacity-20" />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-8">
                    <div className="prose prose-blue max-w-none mb-8">
                      <p className="text-muted-foreground leading-relaxed">{step.content}</p>
                    </div>

                    {step.id === 'country' && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                        {step.options?.map(opt => (
                          <div key={opt} className="flex items-center gap-2 p-3 rounded-lg border bg-secondary/20 hover:bg-secondary transition-colors cursor-pointer">
                            <CheckCircle2 className="h-4 w-4 text-accent" />
                            <span className="font-medium text-sm">{opt}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-4 border-t pt-8">
                      <Button className="flex-1">Explore Detail Guide</Button>
                      <Button variant="outline" asChild>
                        <a href="/coordinator">Talk to Expert</a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}