import { useEffect, useState } from "react";
import axios from "axios";
import { Clock, Trophy, Calendar, BookOpen, AlertCircle, TrendingUp } from "lucide-react";

interface IQuizHistory {
  _id: string;
  score: number;
  total: number;
  percentage: number;
  timeTaken: number;
  submittedAt: string;
  questionSet: {
    title: string;
    description: string;
  };
}

function QuizHistory() {
  const [history, setHistory] = useState<IQuizHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const accessToken = localStorage.getItem("accessToken");
        const response = await axios.get("http://localhost:3000/api/questions/history", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        setHistory(response.data.history || []);
      } catch (error: any) {
        console.error("Fetch error:", error);
        setError(error?.response?.data?.message || "Failed to load quiz history");
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-600 border-t-transparent"></div>
          <p className="text-gray-600 text-lg">Loading quiz history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Failed to Load History</h2>
        <p className="text-red-600 text-lg">{error}</p>
      </div>
    );
  }

  // Calculate statistics
  const totalQuizzes = history.length;
  const averageScore = totalQuizzes > 0 
    ? Math.round(history.reduce((sum, item) => sum + item.percentage, 0) / totalQuizzes)
    : 0;
  const totalTime = history.reduce((sum, item) => sum + item.timeTaken, 0);
  const bestScore = totalQuizzes > 0 
    ? Math.max(...history.map(item => item.percentage))
    : 0;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz History</h1>
        <p className="text-gray-600">Track your progress and review past performance</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center">
          <div className="bg-indigo-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
            <BookOpen className="h-6 w-6 text-indigo-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{totalQuizzes}</p>
          <p className="text-sm text-gray-600">Quizzes Taken</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center">
          <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="h-6 w-6 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{averageScore}%</p>
          <p className="text-sm text-gray-600">Average Score</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center">
          <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Trophy className="h-6 w-6 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{bestScore}%</p>
          <p className="text-sm text-gray-600">Best Score</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center">
          <div className="bg-orange-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Clock className="h-6 w-6 text-orange-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatTime(totalTime)}</p>
          <p className="text-sm text-gray-600">Total Time</p>
        </div>
      </div>

      {/* History List */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Recent Quizzes</h2>
        </div>

        {history.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-6" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No quiz history yet</h3>
            <p className="text-gray-600 mb-6">Take your first quiz to see your progress here.</p>
            <a
              href="/questionset/list"
              className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors duration-200"
            >
              <BookOpen className="h-5 w-5" />
              <span>Browse Quizzes</span>
            </a>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {history.map((item) => (
              <div key={item._id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {item.questionSet.title}
                    </h3>
                    {item.questionSet.description && (
                      <p className="text-sm text-gray-600 mb-3">
                        {item.questionSet.description}
                      </p>
                    )}
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Trophy className="h-4 w-4" />
                        <span>{item.score}/{item.total} correct</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{formatTime(item.timeTaken)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(item.submittedAt)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className={`inline-flex px-4 py-2 text-lg font-semibold rounded-xl ${
                      item.percentage >= 70 
                        ? 'bg-green-100 text-green-800'
                        : item.percentage >= 50
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.percentage}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizHistory;