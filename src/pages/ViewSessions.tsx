import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users, Video, MoreHorizontal } from "lucide-react";
import MedicalHeader from "@/components/MedicalHeader";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// Mock data for sessions - this will be replaced with real data from backend
const mockSessions = [
  {
    id: 1,
    title: "Cardiology Consultation",
    date: "2024-01-15",
    time: "10:00 AM",
    duration: "60 minutes",
    attendees: ["dr.smith@hospital.com", "patient@email.com"],
    status: "scheduled",
    description: "Regular heart checkup and consultation"
  },
  {
    id: 2,
    title: "Team Meeting",
    date: "2024-01-16",
    time: "2:00 PM",
    duration: "30 minutes",
    attendees: ["team@hospital.com", "manager@hospital.com"],
    status: "completed",
    description: "Weekly team sync and updates"
  },
  {
    id: 3,
    title: "Patient Follow-up",
    date: "2024-01-17",
    time: "9:30 AM",
    duration: "45 minutes",
    attendees: ["nurse@hospital.com", "patient2@email.com"],
    status: "cancelled",
    description: "Post-surgery follow-up appointment"
  }
];

const ViewSessions = () => {
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "scheduled":
        return "default";
      case "completed":
        return "secondary";
      case "cancelled":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <MedicalHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">My Sessions</h1>
            <p className="text-muted-foreground">View and manage all your scheduled sessions</p>
          </div>

          <div className="grid gap-6">
            {mockSessions.map((session) => (
              <Card key={session.id} className="shadow-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{session.title}</CardTitle>
                      <CardDescription className="mt-2">{session.description}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getStatusBadgeVariant(session.status)}>
                        {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                      </Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit Session</DropdownMenuItem>
                          <DropdownMenuItem>Join Meeting</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Cancel Session</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="font-medium">Date:</span>
                        <span>{new Date(session.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="font-medium">Time:</span>
                        <span>{session.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Video className="h-4 w-4 text-primary" />
                        <span className="font-medium">Duration:</span>
                        <span>{session.duration}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2 text-sm">
                        <Users className="h-4 w-4 text-primary mt-0.5" />
                        <div>
                          <span className="font-medium">Attendees:</span>
                          <div className="mt-1 space-y-1">
                            {session.attendees.map((email, index) => (
                              <div key={index} className="text-muted-foreground">{email}</div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {session.status === "scheduled" && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <Button className="bg-gradient-primary hover:bg-primary-hover">
                        Join Session
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {mockSessions.length === 0 && (
            <Card className="text-center py-12">
              <CardContent>
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No sessions found</h3>
                <p className="text-muted-foreground mb-4">You haven't scheduled any sessions yet.</p>
                <Button className="bg-gradient-primary hover:bg-primary-hover">
                  Schedule Your First Session
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewSessions;