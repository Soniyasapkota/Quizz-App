import { User, Mail, Hash } from "lucide-react";

function ProfessorInformation({
  id,
  name,
  email,
}: {
  id: string;
  name: string;
  email: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
          <User className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Professor Information</h3>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Hash className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span className="text-sm text-gray-600">ID:</span>
              <span className="text-sm font-mono text-gray-900 bg-gray-50 px-2 py-1 rounded truncate">
                {id}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span className="text-sm text-gray-600">Name:</span>
              <span className="text-sm font-medium text-gray-900">{name}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span className="text-sm text-gray-600">Email:</span>
              <span className="text-sm text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer">
                {email}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Active
          </span>
          <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors duration-200">
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfessorInformation;