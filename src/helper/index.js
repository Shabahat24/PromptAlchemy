import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY
});

export const generateContent = async (useQuerry)=> {
  const prompt = promptGenerator(useQuerry);
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });
  return response
};

export const promptGenerator = (useQuerry)=>{
  return `Create a simple React functional component based on this description:"${useQuerry}"

Requirements:
-Use React.createElement instead of JSX syntax
-Keep it simple, no imports needed
-Name the function 'GeneratedComponent'
-Use inline styles as regular JavaScript objects
-Don't use any JSX syntax, use React.createElement instead
-Don't include any markdown or code block syntax
--Don't include any export statement

Example format:
function GeneratedComponent(){
return React.createElement(
'div',
{style:{padding:'10px'}},
React.createElement(
'button',
{
style: {
backgroundColour: 'blue',
color: 'white',
padding: '10px'
},
onClick: () => alert('Clicked!')
},
'click me'
)
)
}
Return only the component code without any markdown formatting or code block syntax.`;
};

export const purifyCode = (code)=>{
  code = code.replace(/import\s+.*?;\s*/g,"");
  code = code.replace(/\/\/\s*language:\s*\w+/g, "");
  code = code.replace(/export\s+.*?;\s*/g,"");
  return code.trim();
};
