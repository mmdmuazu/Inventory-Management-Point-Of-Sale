import React from "react";
import { Loader2Icon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Loader = () => {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`min-h-[80vh] w-full px-4 py-8 sm:px-6 lg:px-8 ${
        isDarkMode ? "bg-gray-900" : "bg-slate-50"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-3">
            <div
              className={`h-8 w-48 rounded-full ${
                isDarkMode ? "bg-slate-700" : "bg-slate-200"
              } animate-pulse`}
            />
            <div
              className={`h-4 w-64 rounded-full ${
                isDarkMode ? "bg-slate-700" : "bg-slate-200"
              } animate-pulse`}
            />
          </div>
          <div className="flex items-center gap-3">
            <div
              className={`h-10 w-10 rounded-full ${
                isDarkMode ? "bg-slate-700" : "bg-slate-200"
              } animate-pulse`}
            />
            <div
              className={`h-10 w-10 rounded-full ${
                isDarkMode ? "bg-slate-700" : "bg-slate-200"
              } animate-pulse`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-32 rounded-3xl ${
                    isDarkMode ? "bg-slate-800" : "bg-slate-200"
                  } animate-pulse`}
                />
              ))}
            </div>

            <div
              className={`rounded-3xl ${
                isDarkMode ? "bg-slate-800" : "bg-slate-200"
              } h-72 animate-pulse`}
            />

            <div
              className={`rounded-3xl ${
                isDarkMode ? "bg-slate-800" : "bg-slate-200"
              } p-6 space-y-4`}
            >
              <div
                className={`h-4 w-1/3 rounded-full ${
                  isDarkMode ? "bg-slate-700" : "bg-slate-300"
                } animate-pulse`}
              />
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-12 rounded-2xl ${
                    isDarkMode ? "bg-slate-800" : "bg-slate-200"
                  } animate-pulse`}
                />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div
              className={`rounded-3xl ${
                isDarkMode ? "bg-slate-800" : "bg-slate-200"
              } p-6 space-y-4 animate-pulse`}
            >
              <div
                className={`h-4 w-2/5 rounded-full ${
                  isDarkMode ? "bg-slate-700" : "bg-slate-300"
                }`}
              />
              <div className="grid grid-cols-2 gap-4">
                <div
                  className={`h-20 rounded-2xl ${
                    isDarkMode ? "bg-slate-800" : "bg-slate-200"
                  }`}
                />
                <div
                  className={`h-20 rounded-2xl ${
                    isDarkMode ? "bg-slate-800" : "bg-slate-200"
                  }`}
                />
              </div>
            </div>
            <div
              className={`rounded-3xl ${
                isDarkMode ? "bg-slate-800" : "bg-slate-200"
              } p-6 space-y-4 animate-pulse`}
            >
              <div
                className={`h-4 w-1/2 rounded-full ${
                  isDarkMode ? "bg-slate-700" : "bg-slate-300"
                }`}
              />
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-12 rounded-2xl ${
                    isDarkMode ? "bg-slate-800" : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div
          className={`mt-8 rounded-3xl ${
            isDarkMode ? "bg-slate-800" : "bg-slate-200"
          } p-6`}
        >
          <div className="flex items-center justify-between mb-6">
            <div
              className={`h-4 w-48 rounded-full ${
                isDarkMode ? "bg-slate-700" : "bg-slate-300"
              } animate-pulse`}
            />
            <div
              className={`h-8 w-28 rounded-full ${
                isDarkMode ? "bg-slate-700" : "bg-slate-200"
              } animate-pulse`}
            />
          </div>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className={`h-14 rounded-3xl ${
                  isDarkMode ? "bg-slate-800" : "bg-slate-200"
                } animate-pulse`}
              />
            ))}
          </div>
        </div>

        <div
          className={`mt-10 flex items-center gap-3 text-sm ${
            isDarkMode ? "text-slate-400" : "text-slate-500"
          }`}
        >
          <Loader2Icon className="w-5 h-5 animate-spin" />
          <span>Loading content, please wait...</span>
        </div>
      </div>
    </div>
  );
};

export default Loader;
