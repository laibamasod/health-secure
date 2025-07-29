import { Shield, Menu, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const MedicalHeader = () => {
  const { user, isAuthenticated, logout } = useAuth();
  return (
    <header className="bg-background border-b border-border sticky top-0 z-50 shadow-card">
      {/* Trust Bar */}
      <div className="bg-gradient-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span className="font-medium">HIPAA Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>24/7 Support</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            <span>(555) 123-HEALTH</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-primary text-primary-foreground p-2 rounded-lg">
              <Shield className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">HealthSecure</h1>
              <p className="text-sm text-muted-foreground">HIPAA Compliant Healthcare Platform</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="/#services" className="text-foreground hover:text-primary transition-colors font-medium">
              Services
            </a>
            <DropdownMenu>
              <DropdownMenuTrigger className="text-foreground hover:text-primary transition-colors font-medium">
                Schedule
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link to="/schedule-session">Schedule a Session</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/view-sessions">View Existing Sessions</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <a href="/#about" className="text-foreground hover:text-primary transition-colors font-medium">
              About
            </a>
            <a href="/#security" className="text-foreground hover:text-primary transition-colors font-medium">
              Security
            </a>
            <a href="/#contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {!isAuthenticated && (
              <>
                <Button variant="outline" className="hidden sm:inline-flex" asChild>
                  <Link to="/patient-login">Patient Login</Link>
                </Button>
                <Button className="bg-gradient-primary hover:bg-primary-hover shadow-medical">
                  Provider Portal
                </Button>
              </>
            )}
            {isAuthenticated && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarFallback>{user?.name?.[0] || user?.email?.[0] || "U"}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link to="/profile">View Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Navigation</SheetTitle>
                  <SheetDescription>
                    Access all areas of HealthSecure platform
                  </SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col gap-4 mt-6">
                  <a href="/#services" className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                    Services
                  </a>
                  <Link to="/schedule-session" className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                    Schedule a Session
                  </Link>
                  <Link to="/view-sessions" className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                    View Existing Sessions
                  </Link>
                  <a href="/#about" className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                    About
                  </a>
                  <a href="/#security" className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                    Security
                  </a>
                  <a href="/#contact" className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                    Contact
                  </a>
                  <div className="border-t pt-4">
                    {!isAuthenticated ? (
                      <>
                        <Button variant="outline" className="w-full mb-2" asChild>
                          <Link to="/patient-login">Patient Login</Link>
                        </Button>
                        <Button className="w-full bg-gradient-primary">
                          Provider Portal
                        </Button>
                      </>
                    ) : (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Avatar className="w-8 h-8 mx-auto cursor-pointer">
                            <AvatarFallback>{user?.name?.[0] || user?.email?.[0] || "U"}</AvatarFallback>
                          </Avatar>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link to="/profile">View Profile</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default MedicalHeader;