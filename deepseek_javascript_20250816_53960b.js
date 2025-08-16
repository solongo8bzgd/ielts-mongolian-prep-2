// Language translations
const translations = {
    en: {
        testTypeTitle: "Select Test Type",
        fullTestBtn: "Full Speaking Test",
        part1Btn: "Part 1 Only",
        part2Btn: "Part 2 Only",
        part3Btn: "Part 3 Only",
        part1Title: "Part 1: Introduction and Interview",
        part2Title: "Part 2: Long Turn",
        part3Title: "Part 3: Discussion",
        startRecordingBtn: "Start Recording Answers",
        stopRecordingBtn: "Stop Recording",
        submitTestBtn: "Submit Test",
        startPart2Btn: "Start Recording",
        stopPart2Btn: "Stop Recording",
        overallBand: "Overall Band Score",
        fluency: "Fluency and Coherence",
        lexical: "Lexical Resource",
        grammar: "Grammatical Range and Accuracy",
        pronunciation: "Pronunciation",
        feedback: "Feedback",
        newTestBtn: "Start New Test",
        recordingNote: "Recording in progress...",
        preparationTime: "Preparation time: 1 minute",
        speakingTime: "Speaking time: 1-2 minutes"
    },
    mn: {
        testTypeTitle: "Шалгалтын төрөл сонгоно уу",
        fullTestBtn: "Бүтэн ярианы шалгалт",
        part1Btn: "Зөвхөн 1-р хэсэг",
        part2Btn: "Зөвхөн 2-р хэсэг",
        part3Btn: "Зөвхөн 3-р хэсэг",
        part1Title: "1-р хэсэг: Танилцуулга ба ярилцлага",
        part2Title: "2-р хэсэг: Урт хариулт",
        part3Title: "3-р хэсэг: Хэлэлцүүлэг",
        startRecordingBtn: "Хариултаа бичиж эхлэх",
        stopRecordingBtn: "Бичилт зогсоох",
        submitTestBtn: "Шалгалт илгээх",
        startPart2Btn: "Бичилт эхлүүлэх",
        stopPart2Btn: "Бичилт зогсоох",
        overallBand: "Нийт үнэлгээ",
        fluency: "Чадварлаг байдал ба уялдаа холбоо",
        lexical: "Үгийн нөөц",
        grammar: "Дүрмийн зөрүү ба үнэн зөв",
        pronunciation: "Дуудлага",
        feedback: "Санал хүсэлт",
        newTestBtn: "Шинэ шалгалт эхлүүлэх",
        recordingNote: "Бичилт явагдаж байна...",
        preparationTime: "Бэлтгэх хугацаа: 1 минут",
        speakingTime: "Ярих хугацаа: 1-2 минут"
    }
};

// Current language
let currentLanguage = 'en';

// DOM Elements
const englishBtn = document.getElementById('englishBtn');
const mongolianBtn = document.getElementById('mongolianBtn');
const testTypeTitle = document.getElementById('testTypeTitle');
const fullTestBtn = document.getElementById('fullTestBtn');
const part1Btn = document.getElementById('part1Btn');
const part2Btn = document.getElementById('part2Btn');
const part3Btn = document.getElementById('part3Btn');
const testContainer = document.getElementById('testContainer');
const part1Container = document.getElementById('part1Container');
const part2Container = document.getElementById('part2Container');
const part3Container = document.getElementById('part3Container');
const part1Questions = document.getElementById('part1Questions');
const part2Topic = document.getElementById('part2Topic');
const part2Prompt = document.getElementById('part2Prompt');
const startRecordingBtn = document.getElementById('startRecordingBtn');
const stopRecordingBtn = document.getElementById('stopRecordingBtn');
const submitTestBtn = document.getElementById('submitTestBtn');
const startPart2Btn = document.getElementById('startPart2Btn');
const stopPart2Btn = document.getElementById('stopPart2Btn');
const part2Timer = document.getElementById('part2Timer');
const resultsContainer = document.getElementById('resultsContainer');
const overallBand = document.getElementById('overallBand');
const fluencyScore = document.getElementById('fluencyScore');
const lexicalScore = document.getElementById('lexicalScore');
const grammarScore = document.getElementById('grammarScore');
const pronunciationScore = document.getElementById('pronunciationScore');
const fluencyBar = document.getElementById('fluencyBar');
const lexicalBar = document.getElementById('lexicalBar');
const grammarBar = document.getElementById('grammarBar');
const pronunciationBar = document.getElementById('pronunciationBar');
const feedbackContent = document.getElementById('feedbackContent');
const newTestBtn = document.getElementById('newTestBtn');
const recordedAudio = document.getElementById('recordedAudio');

// Test state
let testState = {
    currentPart: null,
    recording: false,
    part2Preparing: false,
    part2Speaking: false,
    part2TimeLeft: 60, // 1 minute for preparation
    part2Interval: null,
    audioChunks: [],
    mediaRecorder: null,
    answers: {
        part1: [],
        part2: '',
        part3: []
    }
};

// Questions data
let questionsData = {
    part1: [],
    part2: [],
    part3: []
};

// Load questions from JSON file
fetch('questions.json')
    .then(response => response.json())
    .then(data => {
        questionsData = data;
    })
    .catch(error => {
        console.error('Error loading questions:', error);
        // Default questions if JSON fails to load
        questionsData = {
            part1: [
                {
                    question: "Where is your hometown?",
                    translation: "Таны төрсөн нутаг хаана байдаг вэ?"
                },
                {
                    question: "What do you like about your hometown?",
                    translation: "Таны төрсөн нутагт юу таалагддаг вэ?"
                }
            ],
            part2: [
                {
                    topic: "Describe a memorable trip you have taken",
                    prompt: "You should say:\n- where you went\n- who you went with\n- what you did\nand explain why it was memorable.",
                    translation: "Аялсан дурсамжтай аялалаа дүрсэл\nТа:\n- хаашаа явааг\n- хэнтэйгээ явааг\n- юу хийсэнээ\nяагаад дурсамжтай болсныг тайлбарла."
                }
            ],
            part3: [
                {
                    question: "Why do people enjoy traveling?",
                    translation: "Яагаад хүмүүс аялалд дуртай вэ?"
                },
                {
                    question: "How has tourism changed in recent years?",
                    translation: "Сүүлийн жилүүдэд аялал жуулчлал хэрхэн өөрчлөгдсөн бэ?"
                }
            ]
        };
    });

// Language switcher
englishBtn.addEventListener('click', () => {
    currentLanguage = 'en';
    englishBtn.classList.add('active');
    mongolianBtn.classList.remove('active');
    updateUI();
});

mongolianBtn.addEventListener('click', () => {
    currentLanguage = 'mn';
    mongolianBtn.classList.add('active');
    englishBtn.classList.remove('active');
    updateUI();
});

// Test type selection
fullTestBtn.addEventListener('click', () => startTest('full'));
part1Btn.addEventListener('click', () => startTest('part1'));
part2Btn.addEventListener('click', () => startTest('part2'));
part3Btn.addEventListener('click', () => startTest('part3'));

// Recording controls
startRecordingBtn.addEventListener('click', startRecording);
stopRecordingBtn.addEventListener('click', stopRecording);
submitTestBtn.addEventListener('click', submitTest);

// Part 2 controls
startPart2Btn.addEventListener('click', startPart2);
stopPart2Btn.addEventListener('click', stopPart2);

// New test button
newTestBtn.addEventListener('click', () => {
    resultsContainer.classList.add('hidden');
    testContainer.classList.add('hidden');
    document.querySelector('.test-selection').classList.remove('hidden');
});

// Update UI based on current language
function updateUI() {
    const lang = translations[currentLanguage];
    
    testTypeTitle.textContent = lang.testTypeTitle;
    fullTestBtn.textContent = lang.fullTestBtn;
    part1Btn.textContent = lang.part1Btn;
    part2Btn.textContent = lang.part2Btn;
    part3Btn.textContent = lang.part3Btn;
    
    if (part1Container && !part1Container.classList.contains('hidden')) {
        part1Container.querySelector('h2').textContent = lang.part1Title;
    }
    
    if (part2Container && !part2Container.classList.contains('hidden')) {
        part2Container.querySelector('h2').textContent = lang.part2Title;
    }
    
    if (part3Container && !part3Container.classList.contains('hidden')) {
        part3Container.querySelector('h2').textContent = lang.part3Title;
    }
    
    startRecordingBtn.textContent = lang.startRecordingBtn;
    stopRecordingBtn.textContent = lang.stopRecordingBtn;
    submitTestBtn.textContent = lang.submitTestBtn;
    startPart2Btn.textContent = lang.startPart2Btn;
    stopPart2Btn.textContent = lang.stopPart2Btn;
    
    if (resultsContainer && !resultsContainer.classList.contains('hidden')) {
        document.querySelector('.score-label').textContent = lang.overallBand;
        document.querySelectorAll('.criteria h3')[0].textContent = lang.fluency;
        document.querySelectorAll('.criteria h3')[1].textContent = lang.lexical;
        document.querySelectorAll('.criteria h3')[2].textContent = lang.grammar;
        document.querySelectorAll('.criteria h3')[3].textContent = lang.pronunciation;
        feedbackContent.previousElementSibling.textContent = lang.feedback;
        newTestBtn.textContent = lang.newTestBtn;
    }
}

// Start test based on selected type
function startTest(type) {
    document.querySelector('.test-selection').classList.add('hidden');
    testContainer.classList.remove('hidden');
    
    // Reset previous test
    part1Container.classList.add('hidden');
    part2Container.classList.add('hidden');
    part3Container.classList.add('hidden');
    startRecordingBtn.classList.remove('hidden');
    stopRecordingBtn.classList.add('hidden');
    submitTestBtn.classList.add('hidden');
    
    testState.currentPart = type;
    testState.answers = { part1: [], part2: '', part3: [] };
    
    // Load appropriate parts
    if (type === 'full' || type === 'part1') {
        loadPart1Questions();
        part1Container.classList.remove('hidden');
    }
    
    if (type === 'full' || type === 'part2') {
        loadPart2Question();
        part2Container.classList.remove('hidden');
    }
    
    if (type === 'full' || type === 'part3') {
        loadPart3Questions();
        part3Container.classList.remove('hidden');
    }
    
    updateUI();
}

// Load Part 1 questions
function loadPart1Questions() {
    part1Questions.innerHTML = '';
    
    questionsData.part1.forEach((question, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        
        const questionText = document.createElement('p');
        questionText.className = 'question-text';
        questionText.textContent = currentLanguage === 'en' ? question.question : question.translation;
        
        const answerInput = document.createElement('textarea');
        answerInput.className = 'answer-input';
        answerInput.placeholder = currentLanguage === 'en' ? 'Type your answer here...' : 'Хариултаа энд бичнэ үү...';
        answerInput.dataset.index = index;
        
        answerInput.addEventListener('input', (e) => {
            testState.answers.part1[index] = e.target.value;
        });
        
        questionItem.appendChild(questionText);
        questionItem.appendChild(answerInput);
        part1Questions.appendChild(questionItem);
    });
}

// Load Part 2 question
function loadPart2Question() {
    const randomIndex = Math.floor(Math.random() * questionsData.part2.length);
    const question = questionsData.part2[randomIndex];
    
    part2Topic.textContent = currentLanguage === 'en' ? question.topic : question.translation.split('\n')[0];
    part2Prompt.textContent = currentLanguage === 'en' ? question.prompt : question.translation.split('\n').slice(1).join('\n');
    
    // Reset timer
    part2Timer.textContent = '01:00';
    testState.part2TimeLeft = 60;
}

// Load Part 3 questions
function loadPart3Questions() {
    part3Questions.innerHTML = '';
    
    questionsData.part3.forEach((question, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        
        const questionText = document.createElement('p');
        questionText.className = 'question-text';
        questionText.textContent = currentLanguage === 'en' ? question.question : question.translation;
        
        const answerInput = document.createElement('textarea');
        answerInput.className = 'answer-input';
        answerInput.placeholder = currentLanguage === 'en' ? 'Type your answer here...' : 'Хариултаа энд бичнэ үү...';
        answerInput.dataset.index = index;
        
        answerInput.addEventListener('input', (e) => {
            testState.answers.part3[index] = e.target.value;
        });
        
        questionItem.appendChild(questionText);
        questionItem.appendChild(answerInput);
        part3Questions.appendChild(questionItem);
    });
}

// Start recording for Part 2
function startPart2() {
    if (!testState.recording) {
        startRecording();
    }
    
    startPart2Btn.classList.add('hidden');
    stopPart2Btn.classList.remove('hidden');
    
    // Start timer
    testState.part2Interval = setInterval(() => {
        testState.part2TimeLeft--;
        
        const minutes = Math.floor(testState.part2TimeLeft / 60);
        const seconds = testState.part2TimeLeft % 60;
        
        part2Timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (testState.part2TimeLeft <= 0) {
            stopPart2();
        }
    }, 1000);
}

// Stop recording for Part 2
function stopPart2() {
    clearInterval(testState.part2Interval);
    stopPart2Btn.classList.add('hidden');
    startPart2Btn.classList.remove('hidden');
    
    if (testState.recording) {
        stopRecording();
    }
    
    // Reset timer for next attempt
    part2Timer.textContent = '01:00';
    testState.part2TimeLeft = 60;
}

// Start audio recording
function startRecording() {
    testState.audioChunks = [];
    
    navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
            testState.mediaRecorder = new MediaRecorder(stream);
            
            testState.mediaRecorder.ondataavailable = e => {
                testState.audioChunks.push(e.data);
            };
            
            testState.mediaRecorder.onstop = () => {
                const audioBlob = new Blob(testState.audioChunks, { type: 'audio/wav' });
                const audioUrl = URL.createObjectURL(audioBlob);
                recordedAudio.src = audioUrl;
                document.querySelector('.audio-player').classList.remove('hidden');
                
                // For Part 2, save the audio URL
                if (testState.currentPart === 'part2' || testState.currentPart === 'full') {
                    testState.answers.part2 = audioUrl;
                }
            };
            
            testState.mediaRecorder.start();
            testState.recording = true;
            startRecordingBtn.classList.add('hidden');
            stopRecordingBtn.classList.remove('hidden');
            submitTestBtn.classList.remove('hidden');
        })
        .catch(err => {
            console.error('Error accessing microphone:', err);
            alert(currentLanguage === 'en' 
                ? 'Could not access microphone. Please check permissions.' 
                : 'Микрофонд хандах боломжгүй. Зөвшөөрлийг шалгана уу.');
        });
}

// Stop audio recording
function stopRecording() {
    if (testState.mediaRecorder && testState.recording) {
        testState.mediaRecorder.stop();
        testState.recording = false;
        stopRecordingBtn.classList.add('hidden');
    }
}

// Submit test and calculate band score
function submitTest() {
    stopRecording();
    
    // Simple band score calculation (in a real app, this would be more sophisticated)
    const calculateScore = (answers) => {
        // This is a simplified version - a real implementation would analyze the answers
        let fluency = 5;
        let lexical = 5;
        let grammar = 5;
        let pronunciation = 5;
        
        // Very basic analysis based on answer length and complexity
        if (answers.part1.length > 0) {
            const totalLength = answers.part1.reduce((sum, ans) => sum + (ans ? ans.length : 0), 0);
            const avgLength = totalLength / answers.part1.length;
            
            if (avgLength > 100) {
                fluency += 1;
                lexical += 1;
                grammar += 1;
            } else if (avgLength < 50) {
                fluency -= 1;
                lexical -= 1;
            }
        }
        
        if (answers.part2) {
            // In a real app, we would analyze the audio for pronunciation and fluency
            pronunciation += 1;
        }
        
        if (answers.part3.length > 0) {
            const complexSentences = answers.part3.filter(ans => 
                ans && (ans.includes('although') || ans.includes('however') || ans.includes('moreover'))
            ).length;
            
            if (complexSentences > 0) {
                grammar += 1;
                lexical += 1;
            }
        }
        
        // Ensure scores are between 0 and 9
        fluency = Math.max(0, Math.min(9, fluency));
        lexical = Math.max(0, Math.min(9, lexical));
        grammar = Math.max(0, Math.min(9, grammar));
        pronunciation = Math.max(0, Math.min(9, pronunciation));
        
        // Calculate overall band score (average of the four criteria)
        const overall = (fluency + lexical + grammar + pronunciation) / 4;
        
        return {
            overall: parseFloat(overall.toFixed(1)),
            fluency: Math.round(fluency),
            lexical: Math.round(lexical),
            grammar: Math.round(grammar),
            pronunciation: Math.round(pronunciation)
        };
    };
    
    const scores = calculateScore(testState.answers);
    
    // Display results
    overallBand.textContent = scores.overall;
    fluencyScore.textContent = scores.fluency;
    lexicalScore.textContent = scores.lexical;
    grammarScore.textContent = scores.grammar;
    pronunciationScore.textContent = scores.pronunciation;
    
    // Animate score bars
    setTimeout(() => {
        fluencyBar.style.width = `${(scores.fluency / 9) * 100}%`;
        lexicalBar.style.width = `${(scores.lexical / 9) * 100}%`;
        grammarBar.style.width = `${(scores.grammar / 9) * 100}%`;
        pronunciationBar.style.width = `${(scores.pronunciation / 9) * 100}%`;
    }, 100);
    
    // Generate feedback
    generateFeedback(scores);
    
    // Show results
    testContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    updateUI();
}

// Generate feedback based on scores
function generateFeedback(scores) {
    const lang = translations[currentLanguage];
    let feedback = '';
    
    if (currentLanguage === 'en') {
        feedback += `<p><strong>Overall Band Score:</strong> ${scores.overall}</p>`;
        
        feedback += `<p><strong>Fluency and Coherence (${scores.fluency}):</strong> `;
        if (scores.fluency >= 7) {
            feedback += "You speak fluently with only occasional repetition or self-correction. Your speech is coherent and easy to follow.";
        } else if (scores.fluency >= 5) {
            feedback += "You speak at a reasonable pace, though with some hesitation and repetition. Try to connect your ideas more smoothly.";
        } else {
            feedback += "Your speech is slow and hesitant with frequent pauses. Practice speaking more continuously on various topics.";
        }
        feedback += '</p>';
        
        feedback += `<p><strong>Lexical Resource (${scores.lexical}):</strong> `;
        if (scores.lexical >= 7) {
            feedback += "You use a wide range of vocabulary appropriately with some less common words. Paraphrasing is effective.";
        } else if (scores.lexical >= 5) {
            feedback += "Your vocabulary is adequate but somewhat limited. Try to use more varied and precise words.";
        } else {
            feedback += "Your vocabulary is basic and sometimes inappropriate. Expand your word bank by reading and noting new words.";
        }
        feedback += '</p>';
        
        feedback += `<p><strong>Grammatical Range and Accuracy (${scores.grammar}):</strong> `;
        if (scores.grammar >= 7) {
            feedback += "You use a variety of complex structures with good control. Errors are rare and don't affect understanding.";
        } else if (scores.grammar >= 5) {
            feedback += "You use a mix of simple and complex structures with some errors, but meaning is generally clear.";
        } else {
            feedback += "Your grammar is limited with frequent errors that sometimes make understanding difficult. Focus on basic structures first.";
        }
        feedback += '</p>';
        
        feedback += `<p><strong>Pronunciation (${scores.pronunciation}):</strong> `;
        if (scores.pronunciation >= 7) {
            feedback += "Your pronunciation is clear with only occasional lapses. Intonation and stress are used effectively.";
        } else if (scores.pronunciation >= 5) {
            feedback += "Your pronunciation is generally clear though with some errors. Some words may be difficult to understand.";
        } else {
            feedback += "Your pronunciation problems may cause some difficulty for the listener. Focus on individual sounds and word stress.";
        }
        feedback += '</p>';
    } else {
        feedback += `<p><strong>Нийт үнэлгээ:</strong> ${scores.overall}</p>`;
        
        feedback += `<p><strong>Чадварлаг байдал ба уялдаа холбоо (${scores.fluency}):</strong> `;
        if (scores.fluency >= 7) {
            feedback += "Та хэлэхдээ чангарч, зөвхөн үе үе давталт эсвэл өөрийгөө засварладаг. Таны яриа уялдаатай бөгөөд дагахад хялбар.";
        } else if (scores.fluency >= 5) {
            feedback += "Та зөв хэмжээнд хэлэхдээ түр зогсолт, давталт гаргадаг. Санаагаа илүү зөөлөн холбохыг хичээгээрэй.";
        } else {
            feedback += "Таны яриа удаан, эргэлзээтэй, байнга түр зогсдог. Өөр өөр сэдвээр тасралтгүй ярих дадлага хийгээрэй.";
        }
        feedback += '</p>';
        
        feedback += `<p><strong>Үгийн нөөц (${scores.lexical}):</strong> `;
        if (scores.lexical >= 7) {
            feedback += "Та өргөн хүрээний үгийг зохих ёсоор ашигладаг. Үгээ өөрөөр илэрхийлэх чадвар сайн.";
        } else if (scores.lexical >= 5) {
            feedback += "Таны үгийн сан хангалттай боловч хязгаарлагдмал. Илүү олон янзын, нарийн үг хэрэглэхийг хичээгээрэй.";
        } else {
            feedback += "Таны үгийн сан үндсэн түвшнийх бөгөөд заримдаа тохиромжгүй. Уншиж, шинэ үгс тэмдэглэх замаар өргөжүүлээрэй.";
        }
        feedback += '</p>';
        
        feedback += `<p><strong>Дүрмийн зөрүү ба үнэн зөв (${scores.grammar}):</strong> `;
        if (scores.grammar >= 7) {
            feedback += "Та олон төрлийн цогц бүтцийг сайн удирдан ашигладаг. Алдаа ховор бөгөөд ойлголтод нөлөөлөхгүй.";
        } else if (scores.grammar >= 5) {
            feedback += "Та энгийн болон цогц бүтцийг холин ашигладаг боловч зарим алдаа гаргадаг. Утга нь ерөнхийдөө тодорхой.";
        } else {
            feedback += "Таны дүрмийн мэдлэг хязгаарлагдмал бөгөөд алдаа их гардаг. Эхлээд энгийн бүтцээр дасгал хийгээрэй.";
        }
        feedback += '</p>';
        
        feedback += `<p><strong>Дуудлага (${scores.pronunciation}):</strong> `;
        if (scores.pronunciation >= 7) {
            feedback += "Таны дуудлага тодорхой бөгөөд зөвхөн үе үе алдаа гаргадаг. Аялгуу, даралтыг үр дүнтэй ашигладаг.";
        } else if (scores.pronunciation >= 5) {
            feedback += "Таны дуудлага ерөнхийдөө тодорхой боловч зарим алдаа гаргадаг. Зарим үгийг ойлгоход хэцүү байж болно.";
        } else {
            feedback += "Таны дуудлагын асуудал сонсогчдод бэрхшээл учруулж болзошгүй. Үе үсэг, үгийн даралтанд анхаарлаа төвлөрүүл.";
        }
        feedback += '</p>';
    }
    
    feedbackContent.innerHTML = feedback;
}