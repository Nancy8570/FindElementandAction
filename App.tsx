
import React, { useState, useCallback } from 'react';
import { generateSeleniumCode } from './services/geminiService';
import CodeBlock from './components/CodeBlock';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [htmlContent, setHtmlContent] = useState('');
  const [searchText, setSearchText] = useState('Private Car');
  const [targetElement, setTargetElement] = useState('the edit icon');
  const [language, setLanguage] = useState('java');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!htmlContent.trim()) {
      setError('HTML content cannot be empty.');
      return;
    }
    if (!searchText.trim()) {
      setError('Search text cannot be empty.');
      return;
    }
    if (!targetElement.trim()) {
      setError('Target element description cannot be empty.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedCode('');

    try {
      const code = await generateSeleniumCode(htmlContent, searchText, targetElement, language);
      setGeneratedCode(code);
    } catch (err) {
      setError('Failed to generate code. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [htmlContent, searchText, targetElement, language]);
  
  const exampleHtml = `<div class="ag-root-wrapper-body ag-layout-normal ag-focus-managed" data-ref="rootWrapperBody" role="presentation">
    <div class="ag-root ag-unselectable ag-layout-normal ag-body-horizontal-content-no-gap" data-ref="eGridRoot" role="grid">
        <div role="row" class="ag-row" aria-rowindex="8">
            <div role="gridcell" col-id="derivedName">
                <span class="ag-cell-value">Private Car</span>
            </div>
            <div role="gridcell" col-id="userActionField">
                 <a style="padding: 0px 5px;">
                    <em class="fas fa-edit color-green"></em>
                 </a>
            </div>
        </div>
         <div role="row" class="ag-row" aria-rowindex="9">
            <div role="gridcell" col-id="derivedName">
                <span class="ag-cell-value">Motor Cycle</span>
            </div>
            <div role="gridcell" col-id="userActionField">
                 <a style="padding: 0px 5px;">
                    <em class="fas fa-edit color-green"></em>
                 </a>
            </div>
        </div>
    </div>
</div>`;


  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
            Selenium Locator Generator
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            AI-powered tool to generate robust Selenium test code from your website's HTML.
          </p>
        </header>

        <main className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col space-y-4">
              <label htmlFor="html-input" className="font-semibold text-gray-300">
                1. Paste Raw HTML
              </label>
              <textarea
                id="html-input"
                value={htmlContent}
                onChange={(e) => setHtmlContent(e.target.value)}
                placeholder="Paste your AG-Grid or table HTML here..."
                className="w-full h-64 lg:h-full p-4 bg-gray-800 border border-gray-700 rounded-lg shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200 text-gray-300 font-mono text-sm"
              />
              <button
                onClick={() => setHtmlContent(exampleHtml)}
                className="text-sm text-teal-400 hover:text-teal-300 self-start"
              >
                Load Example HTML
              </button>
            </div>
            
            <div className="flex flex-col space-y-6 bg-gray-800/50 p-6 rounded-lg border border-gray-700">
              <div>
                <label htmlFor="search-text" className="font-semibold text-gray-300 block mb-2">
                  2. Text to Find in Row
                </label>
                <input
                  id="search-text"
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="e.g., Private Car"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="target-element" className="font-semibold text-gray-300 block mb-2">
                  3. Element to Click in that Row
                </label>
                <input
                  id="target-element"
                  type="text"
                  value={targetElement}
                  onChange={(e) => setTargetElement(e.target.value)}
                  placeholder="e.g., the edit icon"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-300 block mb-2">
                  4. Select Language
                </label>
                <div className="flex space-x-4 p-2 bg-gray-700/50 rounded-lg">
                  <label className={`flex-1 text-center cursor-pointer p-2 rounded-md transition-colors ${language === 'java' ? 'bg-teal-500 text-white' : 'hover:bg-gray-600'}`}>
                    <input 
                      type="radio" 
                      name="language" 
                      value="java" 
                      checked={language === 'java'} 
                      onChange={(e) => setLanguage(e.target.value)}
                      className="sr-only"
                    />
                    Java
                  </label>
                  <label className={`flex-1 text-center cursor-pointer p-2 rounded-md transition-colors ${language === 'python' ? 'bg-teal-500 text-white' : 'hover:bg-gray-600'}`}>
                    <input 
                      type="radio" 
                      name="language" 
                      value="python" 
                      checked={language === 'python'} 
                      onChange={(e) => setLanguage(e.target.value)}
                      className="sr-only"
                    />
                    Python
                  </label>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center p-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-lg shadow-lg hover:from-teal-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                >
                  {isLoading ? (
                    <>
                      <Spinner />
                      Generating...
                    </>
                  ) : (
                    <>
                      <i className="fa fa-cogs mr-2"></i>
                      Generate Selenium Code
                    </>
                  )}
                </button>
              </div>
              
               {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
            </div>
          </div>

          {(generatedCode) && (
            <div className="mt-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-300">Generated Code & Explanation</h2>
              <CodeBlock code={generatedCode} language={language} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
