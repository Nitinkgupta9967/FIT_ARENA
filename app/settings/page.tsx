"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { TopNav, BottomNav } from "@/components/shared/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { 
  User, 
  Bell, 
  Shield,
  Smartphone,
  Watch,
  LogOut,
  ChevronRight,
  Camera,
  Lock,
  Moon,
  Sun,
  HelpCircle,
  FileText,
  MessageSquare,
  Trash2,
  AlertTriangle,
  Check
} from "lucide-react"
import Link from "next/link"
import { mockUser } from "@/lib/mock-data"


export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [darkMode, setDarkMode] = useState(true)

  const settingsSections = [
    {
      id: "profile",
      title: "Profile Settings",
      icon: User,
      description: "Manage your personal information",
    },
    {
      id: "notifications",
      title: "Notifications",
      icon: Bell,
      description: "Control how you receive alerts",
    },
    {
      id: "privacy",
      title: "Privacy & Security",
      icon: Shield,
      description: "Manage your account security",
    },
    
    {
      id: "devices",
      title: "Connected Devices",
      icon: Watch,
      description: "Manage fitness trackers",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <BottomNav />
      
      <main className="container mx-auto px-4 pt-20 pb-24">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Manage your account preferences</p>
        </div>

        {/* Profile Card */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="w-20 h-20 border-2 border-border">
                  <AvatarImage src={mockUser.avatar} />
                  <AvatarFallback>{mockUser.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-accent flex items-center justify-center border-2 border-background">
                  <Camera className="w-4 h-4 text-accent-foreground" />
                </button>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-foreground">{mockUser.name}</h2>
                  
                </div>
                <p className="text-muted-foreground">@{mockUser.username}</p>
                <p className="text-sm text-muted-foreground">{mockUser.email}</p>
              </div>
              <Button variant="outline" size="sm">
                Edit
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Settings Sections */}
        <div className="space-y-3 mb-6">
          {settingsSections.map((section) => (
            <motion.div
              key={section.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Card 
                className="cursor-pointer hover:border-accent/50 transition-colors"
                onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                        <section.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{section.title}</p>
                        <p className="text-sm text-muted-foreground">{section.description}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${
                      activeSection === section.id ? "rotate-90" : ""
                    }`} />
                  </div>

                  {/* Expanded Content */}
                  {activeSection === section.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-border"
                    >
                      {section.id === "profile" && (
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm text-muted-foreground mb-2 block">Display Name</label>
                            <Input defaultValue={mockUser.name} />
                          </div>
                          <div>
                            <label className="text-sm text-muted-foreground mb-2 block">Username</label>
                            <Input defaultValue={mockUser.username} />
                          </div>
                          <div>
                            <label className="text-sm text-muted-foreground mb-2 block">Bio</label>
                            <Textarea defaultValue={mockUser.bio} rows={3} />
                          </div>
                          <div>
                            <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                            <Input defaultValue={mockUser.email} type="email" />
                          </div>
                          <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                            Save Changes
                          </Button>
                        </div>
                      )}

                      {section.id === "notifications" && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">Push Notifications</p>
                              <p className="text-sm text-muted-foreground">Receive push alerts</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">Email Notifications</p>
                              <p className="text-sm text-muted-foreground">Weekly digest emails</p>
                            </div>
                            <Switch />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">Challenge Reminders</p>
                              <p className="text-sm text-muted-foreground">Daily progress reminders</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">Leaderboard Updates</p>
                              <p className="text-sm text-muted-foreground">Rank change alerts</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">Social Activity</p>
                              <p className="text-sm text-muted-foreground">Friend joins, comments</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                        </div>
                      )}

                      {section.id === "privacy" && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">Public Profile</p>
                              <p className="text-sm text-muted-foreground">Allow others to see your profile</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">Show Activity</p>
                              <p className="text-sm text-muted-foreground">Display workout history</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">Show on Leaderboards</p>
                              <p className="text-sm text-muted-foreground">Appear in public rankings</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          <div className="pt-2 border-t border-border">
                            <Button variant="outline" className="w-full">
                              <Lock className="w-4 h-4 mr-2" />
                              Change Password
                            </Button>
                          </div>
                          <Button variant="outline" className="w-full">
                            <Shield className="w-4 h-4 mr-2" />
                            Two-Factor Authentication
                          </Button>
                        </div>
                      )}

                      

                      {section.id === "devices" && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                                <Watch className="w-5 h-5 text-accent" />
                              </div>
                              <div>
                                <p className="font-medium text-foreground">Apple Watch Series 9</p>
                                <p className="text-sm text-muted-foreground">Last synced: 2 min ago</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-accent">
                              <Check className="w-4 h-4" />
                              <span className="text-sm">Connected</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                                <Smartphone className="w-5 h-5 text-muted-foreground" />
                              </div>
                              <div>
                                <p className="font-medium text-foreground">iPhone Health</p>
                                <p className="text-sm text-muted-foreground">Auto-sync enabled</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-accent">
                              <Check className="w-4 h-4" />
                              <span className="text-sm">Connected</span>
                            </div>
                          </div>
                          <Button variant="outline" className="w-full">
                            <Watch className="w-4 h-4 mr-2" />
                            Connect New Device
                          </Button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Appearance */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Moon className="w-5 h-5 text-accent" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <Moon className="w-5 h-5 text-accent" />
                ) : (
                  <Sun className="w-5 h-5 text-warning" />
                )}
                <div>
                  <p className="font-medium text-foreground">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">Use dark theme</p>
                </div>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
          </CardContent>
        </Card>

        

        {/* Support & Legal */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Support & Legal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/help">
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-muted-foreground" />
                  <span className="text-foreground">Help Center</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Link>
            <Link href="/terms">
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-muted-foreground" />
                  <span className="text-foreground">Terms of Service</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Link>
            <Link href="/privacy">
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-muted-foreground" />
                  <span className="text-foreground">Privacy Policy</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Link>
            <Link href="/contact">
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-muted-foreground" />
                  <span className="text-foreground">Contact Us</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Link>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/30">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Danger Zone
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full border-destructive/50 text-destructive hover:bg-destructive/10">
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
            <Button variant="outline" className="w-full border-destructive/50 text-destructive hover:bg-destructive/10">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Account
            </Button>
          </CardContent>
        </Card>

        {/* Version */}
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">FitRival v1.0.0</p>
          <p className="text-xs text-muted-foreground mt-1">Made with passion for fitness</p>
        </div>
      </main>
    </div>
  )
}
