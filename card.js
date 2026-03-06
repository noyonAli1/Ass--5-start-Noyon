





//kaj korbo All button ar jonno..akhon all kard asbe...

// const allbuttonclick = ()=>{
//     const url = ("https://phi-lab-server.vercel.app/api/v1/lab/issues");
//     fetch(url)
//     .then((res)=>res.json())
//     .then((data)=>allButtonJson (data.data))
// }



// const allButtonJson = (allCard)=>{
//           const mainSectionadd = document.getElementById("main-Section-add");
//           mainSectionadd="";
//       allCard.forEach(allCrd => {
//            const newDiv= document.createElement("div");
//            newDiv.innerHTML = `
//            <div class="card bg-base-100 shadow border-t-4 border-green-500">
        
//             <div class="card-body p-4">

//                 <h3 class="font-semibold text-[16px]">
//                     ${allCrd.title}
//                 </h3>

//                 <p class="text-xs text-gray-500">
//                     ${allCrd.description}
//                 </p>

//             </div>

//         </div>
//            `;
//           mainSectionadd.append(newDiv)
//       }); 
          
// };
// allbuttonclick();








// const allcards = () => {
//   fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
//     .then((res) => res.json())
//     .then((data) => cardsection(data.data))
// }

// // allcards();

// const cardsection = (card) => {
   
    
//   const allcard = document.getElementById("all-card");
//   allcard.innerHTML = "";
//   card.forEach(car => {
//  console.log(car);
//     const divadd = document.createElement("div");

//     divadd.innerHTML = `
//         <div class="max-w-sm bg-white rounded-xl shadow-md border border-green-400 overflow-hidden">

 
//   <img 
//     src="${car.image}"
//     alt="${car.name}"
//     class="w-full h-60 object-cover"
//   >

//   <!-- Card Body -->
//   <div class="p-5 space-y-3">

//     <h2 onclick="showDetails(${car.id})" class="text-xl  hover:text-emerald-600 font-bold cursor-pointer">${car.name}</h2>

//     <p class="text-gray-600">
//      ${car.description}
//     </p>

//     <!-- Category -->
//     <button class="border border-green-400 text-green-500 px-4 py-1 rounded-full">
//     ${car.category}
//     </button>

//     <!-- Price + Cart -->
//     <div class="flex items-center justify-between pt-2">
//       <span class="text-green-500 text-xl font-bold">$ ${car.price}</span>

//       <button onclick="allcard(${car.id},'${car.name}',${car.price})" class="bg-green-400 text-white px-5 py-2 rounded-lg shadow hover:bg-green-500">
//         Cart
//       </button>
//     </div>

//   </div>

// </div>
        
//         `;
//     allcard.append(divadd);
//   })

// }



























const allcards = () => {
  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then((res) => res.json())
    .then((data) => cardsection(data.data))
}


const cardsection = (card) => {

  const allcard = document.getElementById("all-card");

  allcard.innerHTML = "";

  card.forEach(car => {

    const divadd = document.createElement("div");

    divadd.innerHTML = `

<div class="card bg-base-100 shadow border-t-4 border-green-500">

  <div class="card-body p-4">

    <div class="flex justify-between items-center">

      <img src="./assets/Open-Status.png" alt="">

      <span class="badge badge-error">
        ${car.priority.toUpperCase()}
      </span>

    </div>


    <h3 class="font-semibold text-[16px] mt-2">
      ${car.title}
    </h3>


    <p class="text-xs text-gray-500">
      ${car.description}
    </p>


    <div class="flex gap-2 mt-2">

      ${
        car.labels.includes("bug")
          ? `<span class="badge badge-error badge-outline">
               <i class="fa-solid fa-bug"></i> BUG
             </span>`
          : ""
      }

      ${
        car.labels.includes("help wanted")
          ? `<span class="badge badge-warning badge-outline">
               <i class="fa-regular fa-life-ring"></i> HELP WANTED
             </span>`
          : ""
      }

    </div>


    <div class="text-xs text-gray-400 mt-3">

      <p>#${car.id} by ${car.author}</p>

      <p>${new Date(car.createdAt).toLocaleDateString()}</p>

    </div>

  </div>

</div>

    `;

    allcard.appendChild(divadd);

  });

}

allcards();