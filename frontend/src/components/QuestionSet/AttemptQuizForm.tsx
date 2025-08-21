import React from "react";
import type { IAttempQuestionForm } from "../../pages/QuestionSet/AttemptQuizPage";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";
import axios from "axios";
import { CheckCircle, Clock, BookOpen, Send } from "lucide-react";
import { useState } from "react";

export interface IAttemptQuizFinalData {
  questionSet: string;
  responses: {
    questionId: string;
    selectedChoicesIds: string[];
  }[];
}

function AttemptQuizForm({
  questionSet,
}: {
  questionSet: IAttempQuestionForm;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const defaultValues: IAttempQuestionForm = {
    ...questionSet,
  };
  const methods = useForm({ defaultValues });

  const { watch, register, handleSubmit } = methods;
  console.log("form values => ", watch());

  const onSubmitHandler = async (data: IAttempQuestionForm) => {
    setIsSubmitting(true);
    
    try {
      const accessToken = localStorage.getItem("accessToken");

      const finalData: IAttemptQuizFinalData = {
        questionSet: data?._id,
        responses: data?.questions?.map((question) => {
          return {
            questionId: question?._id,
            selectedChoicesIds: question?.choices
              ?.filter((choice) => choice?.selected)
              ?.map((ch) => ch?._id),
          };
        }),
      };

      await axios.post(
        "http://localhost:3000/api/questions/answer/attempt",
        finalData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      
      alert("Answer Set Updated Successfully");
    } catch (err) {
      alert("Failed to submit answers. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalQuestions = questionSet.questions.length;
  const estimatedTime = Math.ceil(totalQuestions * 1.5);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quiz Header */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-indigo-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{questionSet.title}</h1>
            
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>{totalQuestions} Questions</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>~{estimatedTime} minutes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quiz Form */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-8">
              {/* Title Field (Hidden in UI, but kept for form structure) */}
              <input type="hidden" {...register("title")} />

              <CreateQuestions />

              <div className="flex justify-center pt-8 border-t border-gray-200">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      <span>Submitting Answers...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit Answers</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </div>
  );
}

function CreateQuestions() {
  const { control } = useFormContext<IAttempQuestionForm>();

  const { fields } = useFieldArray({
    control,
    name: "questions",
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Quiz Questions</h2>
        <div className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-full">
          {fields.length} question{fields.length !== 1 ? 's' : ''} total
        </div>
      </div>

      <div className="space-y-6">
        {fields?.map((field, index) => {
          return (
            <div
              key={field.id}
              className="bg-gradient-to-r from-gray-50 to-indigo-50 rounded-xl p-6 border border-gray-200"
            >
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <span className="text-sm font-medium text-indigo-600">Question {index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 leading-relaxed">
                  {field?.questionText}
                </h3>
              </div>
              
              <CreateChoices questionIndex={index} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<IAttempQuestionForm>();

  const { fields } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-gray-700 mb-3">Select your answer(s):</h4>
      
      <div className="space-y-2">
        {fields?.map((field, index) => {
          return (
            <label
              key={field.id}
              className="flex items-center space-x-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200 cursor-pointer group"
            >
              <input
                type="checkbox"
                {...register(
                  `questions.${questionIndex}.choices.${index}.selected`
                )}
                className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <CheckCircle className="w-5 h-5 text-indigo-400 group-hover:text-indigo-600 transition-colors duration-200" />
              <span className="text-gray-900 group-hover:text-indigo-900 font-medium flex-1">
                {field?.text}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default AttemptQuizForm;