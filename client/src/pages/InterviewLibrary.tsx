import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Code, BarChart, Package, Palette, TrendingUp, Users, Search, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

interface Question {
  question: string;
  type: string;
  difficulty: string;
  answer: string;
}

interface Role {
  name: string;
  questions: Question[];
}

interface Category {
  id: string;
  name: string;
  icon: string;
  roles: Role[];
}

interface LibraryData {
  categories: Category[];
}

const iconMap: Record<string, any> = {
  Code,
  BarChart,
  Package,
  Palette,
  TrendingUp,
  Users
};

export default function InterviewLibrary() {
  const [library, setLibrary] = useState<LibraryData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedRole, setSelectedRole] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetch('/interview-library.json')
      .then(res => res.json())
      .then(data => setLibrary(data))
      .catch(err => console.error('Failed to load interview library:', err));
  }, []);

  if (!library) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading interview library...</p>
      </div>
    );
  }

  const toggleQuestion = (questionId: string) => {
    const newExpanded = new Set(expandedQuestions);
    if (newExpanded.has(questionId)) {
      newExpanded.delete(questionId);
    } else {
      newExpanded.add(questionId);
    }
    setExpandedQuestions(newExpanded);
  };

  const filteredQuestions = library.categories
    .filter(cat => selectedCategory === "all" || cat.id === selectedCategory)
    .flatMap(cat =>
      cat.roles
        .filter(role => selectedRole === "all" || role.name === selectedRole)
        .flatMap(role =>
          role.questions
            .filter(q => selectedDifficulty === "all" || q.difficulty === selectedDifficulty)
            .filter(q => selectedType === "all" || q.type === selectedType)
            .filter(q =>
              searchQuery === "" ||
              q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
              q.answer.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map(q => ({
              ...q,
              category: cat.name,
              role: role.name,
              categoryId: cat.id
            }))
        )
    );

  const allRoles = Array.from(
    new Set(
      library.categories.flatMap(cat => cat.roles.map(role => role.name))
    )
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-100 text-green-700";
      case "intermediate": return "bg-yellow-100 text-yellow-700";
      case "advanced": return "bg-red-100 text-red-700";
      default: return "bg-yellow-500 text-gray-700";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "technical": return "bg-yellow-500 text-gray-700";
      case "behavioral": return "bg-purple-100 text-purple-700";
      default: return "bg-yellow-500 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-yellow-400 border-b-4 border-yellow-400 py-6">
        <div className="container">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-black flex items-center gap-3">
                <BookOpen className="w-8 h-8" />
                Interview Question Library
              </h1>
              <p className="text-gray-600 mt-2">
                Comprehensive collection of interview questions across industries and roles
              </p>
            </div>
            <Link href="/">
              <Button variant="outline" className="border-yellow-400 text-black hover:bg-yellow-400 hover:text-black">
                ← Back to Jobs
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="bg-yellow-400 border-b border-yellow-500 py-6">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-yellow-500 border-yellow-600 text-black"
                />
              </div>
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-yellow-500 border-yellow-600 text-black">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {library.categories.map(cat => (
                  <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Role Filter */}
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="bg-yellow-500 border-yellow-600 text-black">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                {allRoles.map(role => (
                  <SelectItem key={role} value={role}>{role}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Difficulty Filter */}
            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger className="bg-yellow-500 border-yellow-600 text-black">
                <SelectValue placeholder="All Difficulties" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Difficulties</SelectItem>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Type Filter */}
          <div className="flex gap-2 mt-4">
            <Button
              variant={selectedType === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("all")}
              className={selectedType === "all" ? "bg-yellow-400 text-black" : "border-yellow-600 text-gray-600"}
            >
              All Types
            </Button>
            <Button
              variant={selectedType === "technical" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("technical")}
              className={selectedType === "technical" ? "bg-gray-600" : "border-yellow-600 text-gray-600"}
            >
              Technical
            </Button>
            <Button
              variant={selectedType === "behavioral" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("behavioral")}
              className={selectedType === "behavioral" ? "bg-purple-600" : "border-yellow-600 text-gray-600"}
            >
              Behavioral
            </Button>
          </div>

          {/* Results Count */}
          <div className="mt-4">
            <p className="text-gray-400 text-sm">
              Showing <span className="text-black font-semibold">{filteredQuestions.length}</span> questions
            </p>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="container py-8">
        {filteredQuestions.length === 0 ? (
          <Card className="bg-yellow-400 border-yellow-500">
            <CardContent className="py-12 text-center">
              <p className="text-gray-400">No questions found matching your filters.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map((q, i) => {
              const questionId = `${q.categoryId}-${q.role}-${i}`;
              const isExpanded = expandedQuestions.has(questionId);

              return (
                <Card key={questionId} className="bg-yellow-400 border-yellow-500 hover:border-yellow-400 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-lg text-black">{q.question}</CardTitle>
                        <CardDescription className="mt-2 flex flex-wrap gap-2">
                          <Badge variant="outline" className="border-yellow-600 text-gray-600">
                            {q.category} • {q.role}
                          </Badge>
                          <Badge className={getDifficultyColor(q.difficulty)}>
                            {q.difficulty}
                          </Badge>
                          <Badge className={getTypeColor(q.type)}>
                            {q.type}
                          </Badge>
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleQuestion(questionId)}
                        className="text-black hover:text-yellow-300"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-4 h-4 mr-1" />
                            Hide Answer
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4 mr-1" />
                            Show Answer
                          </>
                        )}
                      </Button>
                    </div>
                  </CardHeader>

                  {isExpanded && (
                    <CardContent>
                      <div className="bg-yellow-500 p-4 rounded-lg border border-yellow-600">
                        <h4 className="text-sm font-semibold text-black mb-2">Suggested Answer:</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{q.answer}</p>
                      </div>
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-yellow-400 text-black py-8 mt-12 border-t-4 border-yellow-400">
        <div className="container text-center">
          <p className="text-gray-400">
            © 2024 DIVALASER Software Solutions. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
