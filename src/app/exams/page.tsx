import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Users, Clock, Star } from 'lucide-react';
import Link from 'next/link';

const EXAMS = [
  {
    name: 'IELTS',
    fullName: 'International English Language Testing System',
    description: 'The world\'s most popular English language proficiency test for higher education and global migration.',
    enrolled: '12k+',
    duration: '2h 45m',
    rating: '4.8',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    name: 'PTE',
    fullName: 'Pearson Test of English Academic',
    description: 'Computer-based English language test for international students and visa applicants.',
    enrolled: '8k+',
    duration: '2h 15m',
    rating: '4.7',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    name: 'TOEFL',
    fullName: 'Test of English as a Foreign Language',
    description: 'A standardized test to measure the English language ability of non-native speakers wishing to enroll in English-speaking universities.',
    enrolled: '10k+',
    duration: '3h',
    rating: '4.6',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    name: 'GRE',
    fullName: 'Graduate Record Examination',
    description: 'The most widely accepted graduate admissions test, used by thousands of graduate and business schools worldwide.',
    enrolled: '15k+',
    duration: '3h 45m',
    rating: '4.9',
    color: 'bg-orange-100 text-orange-700',
  }
];

export default function ExamHub() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-primary mb-2">Exam Preparation Hub</h1>
          <p className="text-muted-foreground text-lg">Choose your target exam and start your journey towards excellence.</p>
        </div>
        <Button variant="outline" className="shrink-0" asChild>
          <Link href="/study-plan">Need a personalized plan? Try AI</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {EXAMS.map((exam) => (
          <Card key={exam.name} className="flex flex-col md:flex-row overflow-hidden hover:shadow-lg transition-shadow">
            <div className={`w-full md:w-1/3 p-8 flex flex-col items-center justify-center text-center gap-4 ${exam.color}`}>
              <h2 className="text-5xl font-black">{exam.name}</h2>
              <Badge variant="outline" className="border-current">Academic</Badge>
            </div>
            <div className="flex-1 p-6 flex flex-col">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="text-xl mb-1">{exam.fullName}</CardTitle>
                <CardDescription className="line-clamp-2">{exam.description}</CardDescription>
              </CardHeader>
              <CardContent className="p-0 mb-6 flex-1">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{exam.enrolled} Students</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{exam.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span>{exam.rating} Rating</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    <span>50+ Modules</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-0 gap-3">
                <Button className="flex-1">Enroll Now</Button>
                <Button variant="outline">Learn More</Button>
              </CardFooter>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}