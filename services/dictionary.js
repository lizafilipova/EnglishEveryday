export async function lookupWord(word){
 const q=word.trim();if(!q)throw new Error('Enter an English word.');
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
 try{const response=await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(q.toLowerCase())}`,{signal:controller.signal});
 if(response.status===404)throw new Error('Word not found. Try another word.');
 if(!response.ok)throw new Error('Dictionary is unavailable. Try again.');
 const data=await response.json();const entry=data[0];const meaning=entry?.meanings?.[0];const definition=meaning?.definitions?.[0];if(!definition)throw new Error('No definition available.');
 return {en:entry.word,phonetic:entry.phonetic||entry.phonetics?.find(p=>p.text)?.text||'',partOfSpeech:meaning.partOfSpeech,definition:definition.definition,example:definition.example||''};
 }catch(e){if(e.name==='AbortError')throw new Error('Request timed out. Try again.');if(e instanceof TypeError)throw new Error('Check your internet connection.');throw e;}finally{clearTimeout(timer);}
}
