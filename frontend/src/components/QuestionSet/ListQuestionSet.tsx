import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Play, Clock, FileQuestion, Plus } from "lucide-react";
import LoadingSpinner from "../LoadingSpinner";

export interface IListQuestionSet {
  _id: string;
  title: string;
  questionCount: number;
}

function ListQuestionSet() {
  const [questionSets, setQuestionSet] = useState<IListQuestionSet[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const Navigate = useNavigate();

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setIsLoading(false);
      return;
    }

    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:3000/api/questions/set/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        setQuestionSet(response?.data?.questionSet);
      } catch (error) {
        console.error("Error fetching question sets:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  const TakeQuizHandler = (questionId: string) => {
    Navigate(`/questionset/${questionId}/attempt`);
  };

  if (questionSets.length === 0) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No quiz sets found</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              You haven't created any quiz sets yet. Start by creating your first quiz to share knowledge with others.
            </p>
            <a
              href="/admin/questionset/create"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Quiz
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            My Quiz Collections
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore and take your personalized quizzes. Challenge yourself and track your progress.
          </p>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-8 h-8 text-indigo-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{questionSets.length}</div>
              <div className="text-sm text-gray-600">Total Quiz Sets</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FileQuestion className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {questionSets.reduce((total, quiz) => total + quiz.questionCount, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Questions</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                ~{Math.ceil(questionSets.reduce((total, quiz) => total + quiz.questionCount, 0) * 1.5)} min
              </div>
              <div className="text-sm text-gray-600">Estimated Time</div>
            </div>
          </div>
        </div>

        {/* Quiz Sets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {questionSets.map((question) => (
            <div
              key={question._id}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-32 flex items-center justify-center relative overflow-hidden">
                <BookOpen className="w-12 h-12 text-white/80 absolute top-4 right-4" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-200">
                  {question.title}
                </h3>
                
                <div className="flex items-center space-x-4 mb-6 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <FileQuestion className="w-4 h-4" />
                    <span>{question.questionCount} questions</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>~{Math.ceil(question.questionCount * 1.5)} min</span>
                  </div>
                </div>
                
                <button
                  onClick={() => TakeQuizHandler(question._id)}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Take Quiz</span>
                </button>
              </div>
              
              <div className="px-6 pb-4">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Ready to start</span>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create New Quiz CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to create more?</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Share your knowledge by creating new quiz sets for your community.
            </p>
            <a
              href="/admin/questionset/create"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create New Quiz Set
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListQuestionSet;