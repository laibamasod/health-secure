import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Calendar, Clock, Users } from "lucide-react";
import MedicalHeader from "@/components/MedicalHeader";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import ProtectedRoute from "@/components/ProtectedRoute";
import CalendlyWidget from "@/components/CalendlyWidget";

const ScheduleSession = () => {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-accent/20">
        <MedicalHeader />
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <CalendlyWidget />
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default ScheduleSession;