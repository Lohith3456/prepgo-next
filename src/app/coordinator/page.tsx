"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Phone, UserCheck, LayoutDashboard, Clock, CheckCircle, XCircle, Search, Filter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CoordinatorPortal() {
  const [view, setView] = useState<'request' | 'portal'>('request');
  const { toast } = useToast();

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted!",
      description: "A coordinator will contact you within 10 minutes.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-center mb-8">
        <div className="inline-flex items-center p-1 rounded-full bg-secondary border">
          <button 
            onClick={() => setView('request')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${view === 'request' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
          >
            User: Request Call
          </button>
          <button 
            onClick={() => setView('portal')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${view === 'portal' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
          >
            Mock Coordinator Portal
          </button>
        </div>
      </div>

      {view === 'request' ? (
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-primary mb-4">Talk to an Expert</h1>
            <p className="text-muted-foreground">Request a complimentary 10-minute consultation with our expert coordinators to kickstart your abroad study plans.</p>
          </div>
          
          <Card className="border-t-4 border-t-accent">
            <CardHeader>
              <CardTitle>Consultation Request</CardTitle>
              <CardDescription>Tell us a bit about your goals and we'll reach out.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRequestSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="phone" className="pl-10" placeholder="+1 (555) 000-0000" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="intent">Primary Interest</Label>
                  <select className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>Exam Preparation Only</option>
                    <option>End-to-end Abroad Journey</option>
                    <option>University Selection Help</option>
                    <option>Visa Guidance</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Any specific questions?</Label>
                  <Textarea id="message" placeholder="I am looking for masters programs in AI in Canada..." className="min-h-[100px]" />
                </div>
                <Button type="submit" className="w-full h-12 text-lg">
                  Request Immediate Call
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  By clicking, you agree to be contacted by a PrepGo coordinator on the provided number.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-primary">Coordinator Dashboard</h1>
              <p className="text-muted-foreground">Manage incoming leads and student progress.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input className="pl-9 h-9 w-[200px]" placeholder="Search students..." />
              </div>
              <Button variant="outline" size="sm" className="h-9">
                <Filter className="mr-2 h-4 w-4" /> Filter
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <Card className="bg-primary text-primary-foreground">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium opacity-80">Active Leads</CardTitle>
                <div className="text-2xl font-bold">24</div>
              </CardHeader>
              <CardContent>
                <div className="text-xs opacity-70">+4 since yesterday</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Consultations Today</CardTitle>
                <div className="text-2xl font-bold text-primary">12</div>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">Next in 4 mins</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Pending Apps</CardTitle>
                <div className="text-2xl font-bold text-primary">8</div>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">3 require action</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Visa Success Rate</CardTitle>
                <div className="text-2xl font-bold text-primary">98.4%</div>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">Global Average: 82%</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Consultation Requests</CardTitle>
              <CardDescription>Click to start the session or view student profile.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-secondary/50 border-y">
                    <tr className="text-left font-semibold">
                      <th className="px-6 py-4">Student Name</th>
                      <th className="px-6 py-4">Interest</th>
                      <th className="px-6 py-4">Requested At</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {[
                      { name: 'Sarah Wilson', interest: 'Canada Journey', time: '2 mins ago', status: 'Urgent' },
                      { name: 'Michael Chen', interest: 'IELTS Prep', time: '8 mins ago', status: 'Active' },
                      { name: 'Amara Okafor', interest: 'US Visa Help', time: '15 mins ago', status: 'Pending' },
                      { name: 'David Smith', interest: 'GRE Plan', time: '30 mins ago', status: 'Completed' },
                    ].map((req, i) => (
                      <tr key={i} className="hover:bg-secondary/20 transition-colors">
                        <td className="px-6 py-4 font-medium">{req.name}</td>
                        <td className="px-6 py-4">{req.interest}</td>
                        <td className="px-6 py-4 flex items-center gap-1.5">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          {req.time}
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={req.status === 'Urgent' ? 'destructive' : req.status === 'Completed' ? 'secondary' : 'default'}>
                            {req.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="outline" className="h-8">Profile</Button>
                            <Button size="sm" className="h-8">Connect</Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}