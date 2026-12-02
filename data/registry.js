const PARTS = [];
function registerPart(id,label,questions) {
 if(PARTS.some(p=>p.id===id)) throw new Error("Duplicate part: "+id);
 if(!Array.isArray(questions)||!questions.length||questions.some(q=>typeof q.q!=="string"||q.q.split("___").length!==2||!Array.isArray(q.options)||q.options.length!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>3||typeof q.translation!=="string"||typeof q.explanation!=="string")) throw new Error("Invalid questions: "+id);
 PARTS.push({id,label,questions});
}
