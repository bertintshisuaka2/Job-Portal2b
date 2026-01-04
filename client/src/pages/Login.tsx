import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLocation } from "wouter";
import { FileText } from "lucide-react";

const CORRECT_PIN = "0222";

export default function Login() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [, setLocation] = useLocation();
  const [showDocsPin, setShowDocsPin] = useState(false);
  const [docsPin, setDocsPin] = useState("");
  const [docsError, setDocsError] = useState("");

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ""); // Only allow digits
    if (value.length <= 4) {
      setPin(value);
      setError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (pin === CORRECT_PIN) {
      // Store authentication in sessionStorage
      sessionStorage.setItem("authenticated", "true");
      setLocation("/");
    } else {
      setError("Incorrect PIN. Please try again.");
      setPin("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && pin.length === 4) {
      handleSubmit(e as any);
    }
  };

  const handleDocsPinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 4) {
      setDocsPin(value);
      setDocsError("");
    }
  };

  const handleDocsAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (docsPin === CORRECT_PIN) {
      window.open('/TECHNICAL_DOCUMENTATION.pdf', '_blank');
      setShowDocsPin(false);
      setDocsPin("");
    } else {
      setDocsError("Incorrect PIN. Please try again.");
      setDocsPin("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-600 via-indigo-600 to-purple-700 p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <img
                src="/profile-photo.jpg"
                alt="KABUNDI Tshisuaka"
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-600 shadow-lg"
              />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
          <CardDescription className="text-lg">KABUNDI Tshisuaka</CardDescription>
          <CardDescription>Enter your 4-digit PIN to access the portal</CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                value={pin}
                onChange={handlePinChange}
                onKeyPress={handleKeyPress}
                placeholder="Enter 4-digit PIN"
                className="text-center text-2xl tracking-widest font-bold h-14"
                autoFocus
              />
              
              {error && (
                <p className="text-red-600 text-sm text-center font-medium">
                  {error}
                </p>
              )}
              
              <div className="flex justify-center gap-2 mt-4">
                {[0, 1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className={`w-4 h-4 rounded-full border-2 transition-all ${
                      pin.length > index
                        ? "bg-gray-600 border-gray-600"
                        : "bg-gray-200 border-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-lg bg-gray-600 hover:bg-yellow-600"
              disabled={pin.length !== 4}
            >
              Unlock Portal
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Divalaser Laser Software Solutions</p>
            <p className="text-xs mt-1">Secure Access Portal</p>
          </div>

          {/* Documentation Access */}
          <div className="mt-6 border-t pt-4">
            {!showDocsPin ? (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => setShowDocsPin(true)}
              >
                <FileText className="w-4 h-4 mr-2" />
                View Technical Documentation
              </Button>
            ) : (
              <form onSubmit={handleDocsAccess} className="space-y-4">
                <div className="text-center">
                  <p className="text-sm font-medium mb-2">Enter PIN to Access Documentation</p>
                  <Input
                    type="password"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={4}
                    value={docsPin}
                    onChange={handleDocsPinChange}
                    placeholder="Enter 4-digit PIN"
                    className="text-center text-xl tracking-widest font-bold h-12"
                    autoFocus
                  />
                  {docsError && (
                    <p className="text-red-600 text-xs mt-2">{docsError}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setShowDocsPin(false);
                      setDocsPin("");
                      setDocsError("");
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-gray-600 hover:bg-yellow-600"
                    disabled={docsPin.length !== 4}
                  >
                    Access Docs
                  </Button>
                </div>
              </form>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

