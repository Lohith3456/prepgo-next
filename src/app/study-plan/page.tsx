"use client"

import { useState } from 'react';
import { generatePersonalizedStudyPlan, type PersonalizedStudyPlanOutput } from '@/ai/flows/personalized-study-plan';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Loader2, Calendar, Target, Clock, GraduationCap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function StudyPlanTool() {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<PersonalizedStudyPlanOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const result = await generatePersonalizedStudyPlan({
        examType: formData.get('examType') as string,
        currentSkillLevel: formData.get('skillLevel') as string,
        targetScore: Number(formData.get('targetScore')),
        availableStudyTime: formData.get('studyTime') as string,
      });
      setPlan(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground px-3 py-1 flex items-center gap-1 mx-auto w-fit">
            <Sparkles className="h-3 w-3" /> Powered by GenAI
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-primary mb-4">Personalized Study Planner</h1>
          <p className="text-muted-foreground text-lg">Create a customized study roadmap tailored to your specific goals and schedule.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-xl">Plan Details</CardTitle>
                <CardDescription>Enter your preparation goals</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="examType">Target Exam</Label>
                    <Select name="examType" required defaultValue="IELTS">
                      <SelectTrigger>
                        <SelectValue placeholder="Select Exam" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="IELTS">IELTS</SelectItem>
                        <SelectItem value="PTE">PTE</SelectItem>
                        <SelectItem value="TOEFL">TOEFL</SelectItem>
                        <SelectItem value="GRE">GRE</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="skillLevel">Current Skill Level</Label>
                    <Select name="skillLevel" required defaultValue="Intermediate">
                      <SelectTrigger>
                        <SelectValue placeholder="Select Level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="targetScore">Target Score</Label>
                    <Input id="targetScore" name="targetScore" type="number" placeholder="e.g. 8.5" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="studyTime">Available Study Time</Label>
                    <Input id="studyTime" name="studyTime" placeholder="e.g. 2 hours / day" required />
                  </div>

                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Create My Plan
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-2">
            {!plan && !loading && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-xl bg-secondary/10">
                <Calendar className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                <h3 className="text-xl font-semibold mb-2 text-muted-foreground">No Plan Generated Yet</h3>
                <p className="text-muted-foreground max-w-sm">Fill out the form on the left to generate your personalized AI-driven study schedule.</p>
              </div>
            )}

            {loading && (
              <div className="space-y-4">
                <Card className="animate-pulse">
                  <div className="h-32 bg-secondary/30 rounded-t-xl" />
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-secondary/30 rounded w-3/4" />
                    <div className="h-4 bg-secondary/20 rounded w-1/2" />
                    <div className="space-y-2">
                      <div className="h-3 bg-secondary/10 rounded w-full" />
                      <div className="h-3 bg-secondary/10 rounded w-full" />
                      <div className="h-3 bg-secondary/10 rounded w-3/4" />
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {plan && (
              <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
                <Card className="overflow-hidden border-t-4 border-t-accent">
                  <CardHeader className="bg-primary text-primary-foreground p-8">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <CardTitle className="text-3xl font-bold mb-2">{plan.title}</CardTitle>
                        <CardDescription className="text-primary-foreground/80 text-lg italic leading-relaxed">
                          "{plan.introduction}"
                        </CardDescription>
                      </div>
                      <GraduationCap className="h-12 w-12 text-accent" />
                    </div>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-secondary/50 p-6 rounded-xl">
                        <div className="flex items-center gap-2 mb-3 text-primary font-bold">
                          <Target className="h-5 w-5" />
                          <span>Strategy Summary</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {plan.planSummary}
                        </p>
                      </div>
                      <div className="bg-accent/10 p-6 rounded-xl">
                        <div className="flex items-center gap-2 mb-3 text-primary font-bold">
                          <Sparkles className="h-5 w-5" />
                          <span>Top Study Tips</span>
                        </div>
                        <ul className="space-y-2">
                          {plan.tips.slice(0, 3).map((tip, idx) => (
                            <li key={idx} className="text-sm flex gap-2">
                              <span className="text-accent font-bold">•</span>
                              <span className="text-muted-foreground">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="prose prose-blue max-w-none prose-headings:text-primary prose-headings:font-bold prose-p:text-muted-foreground">
                      <div dangerouslySetInnerHTML={{ __html: plan.detailedPlan.replace(/\n/g, '<br/>') }} className="bg-card border rounded-xl p-8" />
                    </div>

                    <div className="mt-8 p-6 bg-secondary/30 rounded-xl text-center">
                      <p className="font-semibold text-primary">{plan.conclusion}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}