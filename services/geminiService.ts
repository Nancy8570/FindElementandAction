
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateSeleniumCode = async (
  html: string,
  searchText: string,
  targetSelector: string,
  language: string
): Promise<string> => {
  const model = 'gemini-3-pro-preview';

  const basePrompt = `
    **User Requirements:**

    1.  Find the table row that contains the exact text: "${searchText}".
    2.  Within that same row, find and click the element described as: "${targetSelector}".

    **Provided HTML Snippet:**

    \`\`\`html
    ${html}
    \`\`\`

    **Instructions:**

    1.  **Analyze the HTML:** The HTML is from an AG-Grid component. Identify the row and cell structure. The row is likely a \`div\` with \`role="row"\`.
    2.  **Construct an XPath:** Create a robust, relative XPath locator.
        *   First, locate the row element (e.g., \`//div[@role='row']\`) that contains a descendant element with the text "${searchText}". Use \`normalize-space()\` for text matching if necessary.
        *   Then, from that specific row element, find the descendant element that corresponds to the "${targetSelector}". For an "edit icon", look for classes like \`fa-edit\`, tooltips, or ARIA labels.
    `;
    
    let languageSpecificPrompt = '';
    if (language === 'java') {
        languageSpecificPrompt = `
        You are an expert Selenium Test Automation Engineer. Your task is to generate a Java Selenium script based on the provided HTML snippet and user requirements.
        ${basePrompt}
        3.  **Generate Java Code:**
            *   Write a complete, public Java method named \`clickTargetInRow\`. It should use \`org.openqa.selenium.By\` and \`org.openqa.selenium.support.ui.WebDriverWait\` for robustness and reliability.
            *   The method should accept a \`WebDriver driver\` object and a \`String searchText\` as arguments.
            *   Use the constructed XPath to find the target element.
            *   Add a \`.click()\` action on the found element.
            *   Include necessary imports inside a class wrapper.
        4.  **Provide an Explanation:**
            *   After the code block, provide a clear, concise explanation of the logic behind the XPath selector you created.
            *   Also include the necessary Maven dependency for Selenium Java.
        5.  **Output Format:**
            *   The final output must be a single markdown block.
            *   Start with the Java code in a markdown code block (using \`\`\`java).
            *   Follow it immediately with the explanation section, starting with "### Explanation".
            *   After the explanation, add a "### Maven Dependency" section with the dependency in a \`\`\`xml\` block.

        Example of desired output structure:
        \`\`\`java
        import org.openqa.selenium.By;
        import org.openqa.selenium.WebDriver;
        import org.openqa.selenium.support.ui.ExpectedConditions;
        import org.openqa.selenium.support.ui.WebDriverWait;
        import java.time.Duration;

        public class GridActions {
            public void clickTargetInRow(WebDriver driver, String searchText) {
                // Your generated code here
            }
        }
        \`\`\`
        ### Explanation
        [Your explanation here]
        ### Maven Dependency
        \`\`\`xml
        <!-- Your dependency here -->
        \`\`\`
        `;
    } else { // 'python'
        languageSpecificPrompt = `
        You are an expert Selenium Test Automation Engineer. Your task is to generate a Python Selenium script based on the provided HTML snippet and user requirements.
        ${basePrompt}
        3.  **Generate Python Code:**
            *   Write a complete Python function named \`click_target_in_row\`. It should use \`selenium.webdriver.common.by.By\` and \`webdriver.support.ui.WebDriverWait\` for robustness and reliability.
            *   The function should accept a \`driver\` object and the \`searchText\` as arguments.
            *   Use the constructed XPath to find the target element.
            *   Add a \`.click()\` action on the found element.
            *   Include necessary imports.
        4.  **Provide an Explanation:**
            *   After the code block, provide a clear, concise explanation of the logic behind the XPath selector you created.
        5.  **Output Format:**
            *   The final output must be a single markdown block.
            *   Start with the Python code in a markdown code block (using \`\`\`python).
            *   Follow it immediately with the explanation section, starting with "### Explanation".

        Example of desired output structure:
        \`\`\`python
        from selenium.webdriver.remote.webdriver import WebDriver
        from selenium.webdriver.common.by import By
        from selenium.webdriver.support.ui import WebDriverWait
        from selenium.webdriver.support import expected_conditions as EC

        def click_target_in_row(driver: WebDriver, search_text: str):
            # Your generated code here
            pass
        \`\`\`
        ### Explanation
        [Your explanation here]
        `;
    }

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: languageSpecificPrompt,
    });
    
    if (response.text) {
        return response.text;
    } else {
        throw new Error("Received an empty response from Gemini API.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate Selenium code from Gemini API.");
  }
};
