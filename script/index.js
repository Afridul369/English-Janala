// console.log('hnjnjk')
const loadVocabularyCat = ()=>{
    const url = `https://openapi.programming-hero.com/api/levels/all`
    fetch(url)
    .then(res=>res.json())
    .then(data=>displayVocabularyLevels(data.data))
}

const loadVocabulary = (id)=>{
    // console.log(id);
    // return
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url);
    // return
    fetch(url)
    .then(res=>res.json())
    .then((data)=>{
    const activeLevel = document.getElementById(`btn-${id}`)
    // console.log(activeLevel);
    removeClasslist()
    activeLevel.classList.add('active')
    displayVocabularyCard(data.data)
    })
}
const loadVocabularyDetails = (id)=>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    // console.log(url);
    fetch(url)
    .then(res=>res.json())
    .then(data=>displayVocabularyDetails(data.data))
}
const removeClasslist = ()=>{
    const activeButtons = document.getElementsByClassName('active')
    for (const button of activeButtons) {
        button.classList.remove('active')
    }
}
const displayVocabularyDetails =(details)=>{
    // console.log(details)
    document.getElementById('vocDetails').showModal()
    const vocabulary_details_container = document.getElementById('vocabulary-details-container')
    let synonyms = "";
    for (const element of details.synonyms) {
        // console.log(element);
        synonyms += `
      <div class="py-[6px] px-5 bg-[#EDF7FF] rounded">
        ${element}
      </div>
    `;
    }
    vocabulary_details_container.innerHTML = `
   <div class="">
    <h3 class="font-semibold text-3xl">${details.word} (<i class="fa-solid fa-microphone"></i> : ${details.pronunciation})</h3>
  </div>
  <div class="my-8">
     <h1 class="text-xl font-semibold mb-3">Meaning</h1>
     <p class="text-xl font-medium">${details.meaning}</p>
  </div>
  <div class="mb-8">
     <h1 class="text-xl font-semibold mb-3">Example</h1>
     <p class="text-xl font-medium">${details.sentence}</p>
  </div>
  <div class="mb-6">
     <h1 class="text-xl font-semibold mb-3">সমার্থক শব্দ গুলো</h1>
     <div class="flex gap-3">
        ${synonyms}
     </div>
  </div>
  <div class="modal-action">
     <form method="dialog">
       <!-- if there is a button in form, it will close the modal -->
       <button class="btn bg-[#422AD5] text-white text-xl rounded-xl">Complete Learning</button>
     </form>
   </div>
   `
}
const displayVocabularyCard = (cards)=>{
    // console.log(cards);
    // return
    const vocabulary = document.getElementById('vocabulary-card-container')
    vocabulary.innerHTML = ''
    if (cards.length == 0) {
        vocabulary.innerHTML = `
        <div class="w-10/12 col-span-full mx-auto py-16 bg-[#f8f8f8] flex flex-col gap-5 rounded-xl justify-center items-center">
            <img src="./assets/alert-error.png" alt="" srcset="">
            <p class="text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h1 class="text-4xl font-medium">নেক্সট Lesson এ যান</h1>
      </div>
        `
        return
    }
    cards.forEach((card)=>{
        // console.log(card);
        // return
        const cardDiv = document.createElement('div')
        
        //{
            //     "id": 64,
            //     "level": 5,
            //     "word": "Notorious",
            //     "meaning": "কুখ্যাত / বদনামি",
            //     "pronunciation": "নোটোরিয়াস"
            // }
            cardDiv.innerHTML=`
            <div
        class="w-[420px] bg-white rounded-xl shadow-xl p-8 relative text-center"
        >
        <h2 class="text-[32px] font-bold text-gray-900">${card.word}</h2>
        <p class="text-[18px] text-gray-700 mt-2">Meaning/Pronunciation</p>
        <p class="text-[26px] font-semibold text-gray-800 mt-6">
          "${card.meaning} / ${card.pronunciation}"
        </p>
        <div class="flex justify-between mt-8">
            <button onClick="loadVocabularyDetails(${card.id})" class="bg-gray-200 p-2 rounded-xl shadow-sm hover:bg-gray-300 transition">
                <div class="w-6 h-6 flex items-center justify-center bg-gray-700 text-white rounded-full">
                    <i class="fa-solid fa-info text-xs"></i>
                </div>
            </button>
            <button class="bg-gray-200 p-3 rounded-xl shadow-sm hover:bg-gray-300 transition duration-200">
                <i class="fa-solid fa-volume-high text-gray-700 text-lg"></i>
            </button>
        </div>
      </div>
            `
            vocabulary.append(cardDiv)  
        })
    }
// [
//     {
//         "id": 101,
//         "level_no": 1,
//         "lessonName": "Basic Vocabulary"
//     }
// ]
                const displayVocabularyLevels = (idd)=>{
                    // console.log(idd);
                    // return
                    const voc_container = document.getElementById('vocabulary-container')
                    for (const level of idd) {
                        // console.log(level);
                        // return
                        const vocCatBar = document.createElement('div')
                        vocCatBar.innerHTML=`
                        <button id='btn-${level.level_no}' onclick="loadVocabulary(${level.level_no})" class="btn text-[#422AD5] hover:bg-[#422AD5] hover:text-white"><img  src="./assets/fa-book-open.png" alt="" srcset=""> Lesson-${level.level_no}</button>
                        `
                        voc_container.append(vocCatBar)   
                    }
                }
                loadVocabularyCat()