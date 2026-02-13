import React, { useCallback, useState } from 'react'
import './App.css'
import { purifyCode } from './helper'
import { generateContent } from './helper'

const App=() =>{
  const[info,setInfo]=useState({
    userQuery:"",
    error:"",
    loading:false,
    generatedComponent:null
  });

  const handleChange = useCallback((e)=>{
    setInfo((prev)=>({...prev, userQuery: e.target.value}));
  }, [])

  const handleGenerate = useCallback(async()=>{
    if(!info?.userQuery?.length){
      return setInfo((prev)=>({...prev, error:"Please Enter a valid querry"}))
    }

    setInfo((prev)=>({...prev, loading: true, error:"", generatedComponent:null}));

    try {
      const response = await generateContent(info?.userQuery);
      let componentCode = response?.candidates?.[0]?.content?.parts?.[0]?.text;

      componentCode = purifyCode(componentCode);

      const GeneratedComponent = new Function(
        "React",
        `
        try {
          ${componentCode}
          return GeneratedComponent;
        } catch (error) {
          throw error;
        }
        `
      )(React);

      setInfo((prev)=>({
        ...prev,
        generatedComponent: <GeneratedComponent />,
        error:"",
        userQuery:""
      }));

    } catch (error) {
      setInfo((prev)=>({
        ...prev,
        error: error?.message || "Something went wrong, Please try again"
      }));
    } finally {
      setInfo((prev)=>({...prev, loading:false}));
    }

  },[info?.userQuery]);

  return (
    <>
      <div className='codeGeneratorParentContainer'>
        <div className='inputSectionContainer'>
          <textarea
            className='textAreaInput'
            placeholder='Describe your react component..'
            value={info.userQuery}
            onChange={handleChange}
          />
          <button className='generateButton' onClick={handleGenerate}>
            Generate
          </button>
        </div>

        <div className='previewSectionContainer'>
          {info?.error && <div className='error-message'>{info?.error}</div>}

          {info?.generatedComponent ? (
            info.generatedComponent
          ) : (
            <div className='emptyMessage'>
              {info?.loading ? (
                <div className='loading-container'>
                  <div className='loading-spinner'></div>
                  <span>Generate component</span>
                </div>
              ) : (
                <p>Describe your component field and click generate</p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default App
