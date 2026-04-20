import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Advanced';
const TEST_UNIT = '10';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: '1. Hiro is my friend ________ travelled around Asia on his bicycle.', options: ['which', 'whose', 'that'], correct: 2, explanation: '"That" is correct because it refers to "my friend" and introduces the defining relative clause naturally. "Whose" would need a noun after it, such as "whose bicycle".' },
        { id: 'g2', text: '2. Culloden, ________ is the site of the last battle on British soil, is visited by thousands of tourists.', options: ['that', 'which', 'where'], correct: 1, explanation: '"Which" is right because this is a non-defining relative clause giving extra information about Culloden. "That" is not normally used after commas in this kind of clause.' },
        { id: 'g3', text: '3. Sadly, Zoe didn’t complete her studies at university, ________.', options: ['which is a real shame', 'of which is a real shame', 'that’s a real shame'], correct: 0, explanation: '"Which is a real shame" correctly comments on the whole previous idea. "That’s a real shame" may sound possible in speech, but it does not fit the relative-clause pattern here.' },
        { id: 'g4', text: '4. ________ I did the exercise like that was to avoid hurting my sore knee.', options: ['The reason for', 'The reason because', 'The reason why'], correct: 2, explanation: '"The reason why" is the natural phrase before a full clause explaining the reason. "The reason because" is not standard English.' },
        { id: 'g5', text: '5. The incident ________ my colleague is referring actually took place two months ago.', options: ['to which', 'to that', 'to what'], correct: 0, explanation: '"To which" is correct because the verb phrase is "refer to", and the preposition stays with the relative pronoun. "To that" is not used in this relative structure.' },
        { id: 'g6', text: '6. The place ________ we stayed was fantastic, but I can’t say the same about the weather!', options: ['what', 'who', 'where'], correct: 2, explanation: '"Where" is right because it refers to a place and replaces "in which". "Who" is for people, so it cannot fit here.' },
        { id: 'g7', text: '7. I think it was March last year ________ we met in Newcastle, but I haven’t heard from her since.', options: ['when', 'while', 'where'], correct: 0, explanation: '"When" is correct because it refers to a time expression, "March last year". "Where" would only be used for a place, not a time.' },
        { id: 'g8', text: '8. Johan is the only friend ________ I would really confide something like this.', options: ['whom in', 'in whom', 'to who'], correct: 1, explanation: '"In whom" is correct because the verb pattern is "confide in someone". "To who" uses the wrong preposition and also sounds grammatically weak here.' },
        { id: 'g9', text: '9. ________ you need to do is keep practising – be patient!', options: ['That', 'Which', 'All'], correct: 2, explanation: '"All" is correct because the expression is "All you need to do...". "Which you need to do" is not a natural clause in this sentence.' },
        { id: 'g10', text: '10. Is this the road ________ goes straight into the city centre?', options: ['where', 'what', 'that'], correct: 2, explanation: '"That" is right because it refers back to "the road" as the subject of the relative clause. "Where" would need a clause like "where we turn", not "where goes".' },
        { id: 'g11', text: '11. That’s the woman ________ son won the Olympic gold medal.', options: ['who', 'whose', 'whom'], correct: 1, explanation: '"Whose" is correct because the sentence needs a possessive form before "son". "Who" cannot show possession on its own.' },
        { id: 'g12', text: '12. ________ I enjoy most about my exercise class is going for a coffee with everyone afterwards.', options: ['That', 'All', 'What'], correct: 2, explanation: '"What" is right because it means "the thing that". "All" can work in some patterns, but here "What I enjoy most" is the natural structure.' },
        { id: 'g13', text: '13. My cousins, ________ live in Australia, are coming over to stay next month.', options: ['many of whose', 'all of whom', 'none of which'], correct: 1, explanation: '"All of whom" is correct because it refers to people and matches the idea that all the cousins live there. "Which" is used for things, not people.' },
        { id: 'g14', text: '14. She bought two different outfits for the wedding, ________ suited her at all.', options: ['both of which', 'either of which', 'neither of which'], correct: 2, explanation: '"Neither of which" is right because the sentence says not one of the two outfits suited her. "Both of which" would mean the opposite.' },
        { id: 'g15', text: '15. Do your children always listen to ________ you say?', options: ['what', 'that', 'which'], correct: 0, explanation: '"What" is correct because it means "the things that" in this sentence. "That you say" would need a noun before it, so it cannot stand alone here.' },
        { id: 'g16', text: '16. The ________ that annoyed me the most was that they denied it all despite the evidence.', options: ['reason', 'thing', 'time'], correct: 1, explanation: '"Thing" is the natural noun here because it refers to one specific fact that annoyed the speaker. "Reason" would not fit well with the clause that follows.' },
        { id: 'g17', text: '17. ________ my instructor who advised me not to train too hard.', options: ['There was', 'It was', 'What was'], correct: 1, explanation: '"It was" is correct because this is a cleft sentence used for emphasis: "It was my instructor who...". "There was" changes the structure completely and does not fit.' },
        { id: 'g18', text: '18. ________ impressed me most was her attitude to keeping fit. I mean, she’s almost ninety!', options: ['That', 'Who', 'What'], correct: 2, explanation: '"What" is right because it means "the thing that". "Who impressed me most" would need a person directly after it, which is not what the sentence does.' },
        { id: 'g19', text: '19. ________ we got stuck in traffic and, as a result, missed our flight.', options: ['What happened was', 'What we did', 'What happened'], correct: 0, explanation: '"What happened was" correctly introduces the explanation of the situation. "What happened" on its own leaves the sentence unfinished.' },
        { id: 'g20', text: '20. The manager ________ I spoke was incredibly helpful and informative.', options: ['whom', 'who', 'to whom'], correct: 2, explanation: '"To whom" is correct because the verb pattern is "speak to someone". "Whom I spoke" would be incomplete because the preposition is missing.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'v1', text: '21. She ________ to answer any of my questions.', options: ['deplored', 'denied', 'declined'], correct: 2, explanation: '"Declined" is correct because it means refused politely. "Denied" means said something was not true, which is a different idea.' },
        { id: 'v2', text: '22. Where’s Dan? Has he ________ off again?', options: ['strolled', 'wandered', 'walked'], correct: 1, explanation: '"Wandered off" is the natural phrasal expression for going away without much purpose. "Walked off" is possible in other contexts, but it does not give the same careless sense here.' },
        { id: 'v3', text: '23. If you understand your own ________, then you can work to improve them.', options: ['weaks', 'weak', 'weaknesses'], correct: 2, explanation: '"Weaknesses" is the correct noun because the sentence is talking about weak points or limitations. "Weak" is an adjective, so it cannot fit after "your own".' },
        { id: 'v4', text: '24. Everyone seemed to know each other really well. It made me feel like ________.', options: ['an outsider', 'a stranger', 'a foreigner'], correct: 0, explanation: '"An outsider" is right because the speaker feels excluded from the group. "A foreigner" refers to nationality, which is not the main idea here.' },
        { id: 'v5', text: '25. Exercising in the countryside really________ your senses.', options: ['strengthens', 'declines', 'heightens'], correct: 2, explanation: '"Heightens your senses" means makes them stronger or more alert, so it fits naturally. "Declines" is the wrong meaning and also sounds ungrammatical here.' },
        { id: 'v6', text: '26. My brother works for a charity which supports ________ to settle in their new country.', options: ['emigrants', 'immigrants', 'migrants'], correct: 1, explanation: '"Immigrants" is correct because they are people arriving in a new country and settling there. "Emigrants" focuses on the act of leaving their old country instead.' },
        { id: 'v7', text: '27. Rory’s quite ________. He doesn’t tend to talk much about his private life.', options: ['reserved', 'shy', 'reclusive'], correct: 0, explanation: '"Reserved" fits because it describes someone who keeps personal things to themselves. "Reclusive" suggests avoiding people much more strongly, which goes further than the sentence says.' },
        { id: 'v8', text: '28. The path through the mountains was too narrow so they had to ________ it.', options: ['flatten', 'lengthen', 'widen'], correct: 2, explanation: '"Widen" is correct because the problem is that the path is too narrow. "Lengthen" would make it longer, not broader.' },
        { id: 'v9', text: '29. If you try hard you will ________ your ambitions.', options: ['reach', 'achieve', 'succeed'], correct: 1, explanation: '"Achieve your ambitions" is the natural collocation in English. "Succeed your ambitions" is not a correct structure.' },
        { id: 'v10', text: '30. Lifting weights really helped ________ my upper body.', options: ['strengthen', 'stronger', 'strong'], correct: 0, explanation: '"Helped strengthen" is correct because "help" is followed by the base verb here. "Stronger" and "strong" cannot work after "helped" in this pattern.' },
        { id: 'v11', text: '31. You’ll need to improve the ________ if you want to grow vegetables here.', options: ['ground', 'floor', 'soil'], correct: 2, explanation: '"Soil" is the correct word because vegetables grow in soil. "Floor" is for indoor surfaces, so it does not fit at all.' },
        { id: 'v12', text: '32. You shouldn’t jump into the swimming pool if you don’t know the ________ of the water.', options: ['deep', 'depth', 'deepen'], correct: 1, explanation: '"Depth" is the noun needed here because the sentence asks about how deep the water is. "Deep" is an adjective, so it cannot fit after "the".' },
        { id: 'v13', text: '33. We were given a table for two on the terrace. It was very ________.', options: ['lovely', 'intimate', 'dramatic'], correct: 1, explanation: '"Intimate" is correct because a small table for two suggests a private, close atmosphere. "Dramatic" does not match that romantic or quiet idea.' },
        { id: 'v14', text: '34. The government ________ the use of violence during protests. Any reports will be investigated.', options: ['denies', 'declines', 'deplores'], correct: 2, explanation: '"Deplores" means strongly condemns or disapproves of something, so it fits perfectly. "Denies" would mean says it is not true, which is a different message.' },
        { id: 'v15', text: '35. to make something longer', options: ['lengthen', 'length', 'longer'], correct: 0, explanation: '"Lengthen" is the verb meaning make something longer. "Length" is a noun, and "longer" is just the comparative adjective.' },
        { id: 'v16', text: '36. to say that something isn’t true', options: ['commentate', 'deny', 'refuse'], correct: 1, explanation: '"Deny" is the correct verb for saying something is not true. "Refuse" means say no to doing something, which is different.' },
        { id: 'v17', text: '37. to walk to a particular destination in a slow relaxed way', options: ['wander', 'sprint', 'stroll'], correct: 2, explanation: '"Stroll" means walk in a slow, relaxed way, usually with some destination in mind. "Wander" suggests moving without a clear direction.' },
        { id: 'v18', text: '38. to arrive at a particular point', options: ['achieve', 'reach', 'journey'], correct: 1, explanation: '"Reach" is the correct verb for arriving at a place or point. "Journey" is usually a noun, not the verb needed here.' },
        { id: 'v19', text: '39. a way of describing a smooth, even surface', options: ['flatter', 'flat', 'flatten'], correct: 1, explanation: '"Flat" is the adjective that describes a smooth, even surface. "Flatten" is a verb meaning make something flat.' },
        { id: 'v20', text: '40. a person you don’t know', options: ['stranger', 'foreigner', 'outsider'], correct: 0, explanation: 'A "stranger" is simply someone you do not know. A "foreigner" is about nationality, and an "outsider" is someone not included in a group.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: '1. Tick (✓) the correct sound for the capital letters in the sentence: Mark somehow managed to tEARr a ligament in training so he won’t be able to play for a while.', options: ['/e/', '/eə/', '/ɪə/'], correct: 1, explanation: 'In this sentence, "tear" is pronounced with /eə/, so option B is correct. The /ɪə/ sound would fit words like "fear", not this meaning of "tear".' },
        { id: 'p2', text: '2. Tick (✓) the correct sound for the capital letters in the sentence: Players have to leave the pitch while they’re having a wOUnd treated.', options: ['/uː/', '/aʊ/', '/ʊ/'], correct: 0, explanation: 'Here "wound" is the injury noun, pronounced /wuːnd/, so option A is correct. Option B would match the past form of "wind", which is a different word.' },
        { id: 'p3', text: '3. Tick (✓) the correct sound for the capital letters in the sentence: Jill doesn’t seem to be talking to Tim – perhaps they’ve had a rOW.', options: ['/əʊ/', '/ɒ/', '/aʊ/'], correct: 2, explanation: 'In this meaning, "row" is pronounced /raʊ/, so option C is right. Option A would fit "row" meaning a line of things, which is different.' },
        { id: 'p4', text: '4. Tick (✓) the correct sound for the capital letters in the sentence: I like golf but I must admit, I’m not very good at pUtting!', options: ['/ʊ/', '/uː/', '/ʌ/'], correct: 1, explanation: 'In "putting", the vowel is /ʊ/, so option A is correct. The /ʌ/ sound would be heard in words like "cut", not "put".' },
        { id: 'p5', text: '5. Tick (✓) the correct sound for the capital letters in the sentence: The lEAd weights on the diver’s belt helped her to sink deep beneath the water’s surface.', options: ['/ə/', '/e/', '/iː/'], correct: 1, explanation: 'In "lead" meaning the metal, the vowel sound is /e/, so option B is correct. The /iː/ sound would belong to the verb "lead", which is a different word.' },
        { id: 'p6', text: '6. Which is the correctly stressed syllable?', options: ['flex|i|<b>bi</b>|li|ty', 'flex|<b>i</b>|bi|li|ty', '<b>flex</b>|i|bi|li|ty'], correct: 0, explanation: 'The stress falls on flex-i-BI-li-ty, so option A is correct. The earlier syllables are weaker in normal pronunciation.' },
        { id: 'p7', text: '7. Which is the correctly stressed syllable?', options: ['<b>in</b>|ti|mate', 'in|<b>ti</b>|mate', 'in|ti|<b>mate</b>'], correct: 0, explanation: 'As an adjective, "intimate" is stressed on the first syllable: IN-ti-mate. That is why option A is right.' },
        { id: 'p8', text: '8. Which is the correctly stressed syllable?', options: ['in|<b>ten</b>|si|fy', '<b>in</b>|ten|si|fy', 'in|ten|si|<b>fy</b>'], correct: 0, explanation: 'The main stress is on in-TEN-si-fy, so option A is correct. The first and last syllables are not the strongest ones.' },
        { id: 'p9', text: '9. Which is the correctly stressed syllable?', options: ['<b>for</b>|eign|er', 'for|<b>eign</b>|er', 'for|eign|<b>er</b>'], correct: 0, explanation: 'The word "foreigner" is stressed on the first syllable: FOR-eign-er. The other options put the stress too far to the right.' },
        { id: 'p10', text: '10. Which is the correctly stressed syllable?', options: ['re|<b>clu</b>|sive', '<b>re</b>|clu|sive', 're|clu|<b>sive</b>'], correct: 0, explanation: 'The stress falls on re-CLU-sive, so option A is correct. The other syllables are not the main stressed part.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({ ...student, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({ ...student, class: e.target.value })} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left text-lg leading-relaxed">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A', 'B', 'C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A', 'B', 'C'][i]}.</span>
                                      <span dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}