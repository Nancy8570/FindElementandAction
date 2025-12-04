
import React, { useState, useEffect } from 'react';

interface CodeBlockProps {
  code: string;
  language: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language }) => {
  const [isCodeCopied, setIsCodeCopied] = useState(false);
  const [isDepCopied, setIsDepCopied] = useState(false);

  const [mainCode, setMainCode] = useState('');
  const [explanation, setExplanation] = useState('');
  const [dependency, setDependency] = useState('');

  useEffect(() => {
    // Reset states on code change
    setMainCode('');
    setExplanation('');
    setDependency('');

    const codeBlockRegex = new RegExp("```" + language + "([\\s\\S]*?)```");
    const codeMatch = code.match(codeBlockRegex);
    const codePart = codeMatch ? codeMatch[1].trim() : 'Could not parse code.';
    setMainCode(codePart);

    const explanationMatch = code.match(/### Explanation([\s\S]*?)(### Maven Dependency|$)/);
    const explanationPart = explanationMatch ? explanationMatch[1].trim() : 'Could not parse explanation.';
    setExplanation(explanationPart);
    
    if (language === 'java') {
      const dependencyMatch = code.match(/### Maven Dependency([\s\S]*?)```xml([\s\S]*?)```/);
      const dependencyXml = dependencyMatch && dependencyMatch[2] ? dependencyMatch[2].trim() : '';
      setDependency(dependencyXml);
    }

  }, [code, language]);


  const handleCopyCode = () => {
    navigator.clipboard.writeText(mainCode);
    setIsCodeCopied(true);
    setTimeout(() => setIsCodeCopied(false), 2000);
  };

  const handleCopyDep = () => {
    navigator.clipboard.writeText(dependency);
    setIsDepCopied(true);
    setTimeout(() => setIsDepCopied(false), 2000);
  };


  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 space-y-px">
      <div className="bg-gray-800/50 p-4">
        <h3 className="text-lg font-semibold text-teal-400 capitalize">{language} Code</h3>
        <div className="relative mt-2">
          <pre className="text-sm text-gray-300 overflow-x-auto p-4 rounded-lg font-mono bg-gray-900/70">
            <code>{mainCode}</code>
          </pre>
          <button
            onClick={handleCopyCode}
            className="absolute top-2 right-2 px-3 py-1 bg-gray-600 hover:bg-gray-500 text-white text-xs font-bold rounded-md transition-colors"
          >
            {isCodeCopied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
      <div className="p-4 bg-gray-800/50">
        <h3 className="text-lg font-semibold text-blue-400 mb-2">Explanation</h3>
        <div className="prose prose-invert prose-sm max-w-none text-gray-400" dangerouslySetInnerHTML={{ __html: explanation.replace(/\n/g, '<br />') }} />
      </div>
      {dependency && (
        <div className="p-4 bg-gray-800/50">
           <h3 className="text-lg font-semibold text-purple-400">Maven Dependency</h3>
           <div className="relative mt-2">
            <pre className="text-sm text-gray-300 overflow-x-auto p-4 rounded-lg font-mono bg-gray-900/70">
              <code>{dependency}</code>
            </pre>
            <button
                onClick={handleCopyDep}
                className="absolute top-2 right-2 px-3 py-1 bg-gray-600 hover:bg-gray-500 text-white text-xs font-bold rounded-md transition-colors"
            >
                {isDepCopied ? 'Copied!' : 'Copy'}
            </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default CodeBlock;
