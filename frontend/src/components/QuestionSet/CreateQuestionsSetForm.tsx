import axios from "axios";
import { FormProvider, useFieldArray, useForm, useFormContext } from "react-hook-form";
import { Plus, Minus, Save, HelpCircle, CheckCircle } from "lucide-react";
import { useState } from "react";

interface QuestionSetform {
  title: string;
  questions: {
    questionText: string;
    choices: { label: string; text: string; correctAnswer: boolean }[];
  }[];
}

function CreateQuestionSetForm() {
  const [isLoading, setIsLoading] = useState(false);
  
  const defaultValues: QuestionSetform = {
    title: "",
    questions: [
      {
        questionText: "",
        choices: [],
      },
    ],
  };
  
  const methods = useForm({ defaultValues });
  const { register, watch, handleSubmit } = methods;
  console.log("form values =>", watch());

  const onSubmitHandler = async (data: QuestionSetform) => {
    setIsLoading(true);
    
    try {
      const accessToken = localStorage.getItem("accessToken");
      await axios.post("http://localhost:3000/api/admin/questionset/create", data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      alert("Question Set Created Successfully");
      // Reset form after successful submission
      methods.reset(defaultValues);
    } catch (err) {
      alert("Failed to create question set. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Create Quiz Set
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Design engaging quizzes to test knowledge and enhance learning experiences.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-8">
              {/* Title Section */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  Quiz Title
                </label>
                <input
                  {...register("title")}
                  placeholder="Enter your quiz title"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-lg"
                />
              </div>

              <CreateQuestions />

              <div className="flex justify-center pt-8">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      <span>Creating Quiz Set...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      <span>Create Quiz Set</span>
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
  const { register, control } = useFormContext<QuestionSetform>();
  const { append, remove, fields } = useFieldArray({
    control,
    name: "questions",
  });

  const AddQuestionHandler = () => {
    append({
      choices: [],
      questionText: "",
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
          <HelpCircle className="w-6 h-6 text-indigo-600" />
          <span>Quiz Questions</span>
        </h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {fields.length} question{fields.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="space-y-6">
        {fields?.map((field, index) => {
          const RemoveQuestionHandler = () => {
            remove(index);
          };

          return (
            <div
              key={field.id}
              className="bg-gray-50 rounded-xl p-6 border border-gray-200 relative"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Question {index + 1}
                </h3>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={RemoveQuestionHandler}
                    className="flex items-center space-x-1 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-lg transition-colors duration-200"
                  >
                    <Minus className="w-4 h-4" />
                    <span className="text-sm">Remove</span>
                  </button>
                )}
              </div>

              <div className="mb-6">
                <input
                  {...register(`questions.${index}.questionText`)}
                  placeholder="Enter your question"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                />
              </div>

              <CreateChoices questionIndex={index} />
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={AddQuestionHandler}
          className="flex items-center space-x-2 mx-auto bg-indigo-50 text-indigo-600 px-6 py-3 rounded-lg border-2 border-dashed border-indigo-300 hover:bg-indigo-100 transition-colors duration-200"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Question</span>
        </button>
      </div>
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<QuestionSetform>();
  const { append, remove, fields } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  const AddChoicesHandler = () => {
    append({
      label: fields?.length.toString(),
      text: "",
      correctAnswer: false,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold text-gray-700">Answer Choices</h4>
        <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded">
          {fields.length} choice{fields.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="space-y-3">
        {fields?.map((field, index) => {
          const RemoveChoiceHandler = () => {
            remove(index);
          };

          return (
            <div
              key={field.id}
              className="flex items-center space-x-3 bg-white rounded-lg p-4 border border-gray-200"
            >
              <div className="flex items-center">
                <input
                  type="checkbox"
                  {...register(`questions.${questionIndex}.choices.${index}.correctAnswer`)}
                  className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
              </div>

              <input
                {...register(`questions.${questionIndex}.choices.${index}.text`)}
                placeholder={`Choice ${index + 1}`}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
              />

              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={RemoveChoiceHandler}
                  className="flex items-center justify-center w-8 h-8 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors duration-200"
                >
                  <Minus className="w-4 h-4" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={AddChoicesHandler}
        className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg border border-dashed border-indigo-300 transition-colors duration-200"
      >
        <Plus className="w-4 h-4" />
        <span>Add Choice</span>
      </button>
    </div>
  );
}

export default CreateQuestionSetForm;