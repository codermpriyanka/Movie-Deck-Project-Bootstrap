const prev_btn=document.getElementById("prev-btn")
const nxt_btn=document.getElementById("nxt-btn")
const favorites=document.getElementById("favorites")
const all_btn=document.getElementById("all-btn")
const searchInput=document.getElementById("search-input")
const search_btn=document.getElementById("search-btn")
const sort_date= document.getElementById("sort-by-date")
const sortby_rating =document.getElementById("sort-by-rating")
const reset=document.getElementById("reset")
let currentMovies=[]
let likeArray=[]
const api_key="c3f47f2e97bb424c00809962e8b21945"
let page=1
let totalPages=0;
const APIurl= `https://api.themoviedb.org/3/movie/top_rated?api_key=${api_key}&language=en-US&page=`;
async function getPaginationMovieData(page){
    const response=await fetch(`${APIurl}${page}`)
    const movieData=await response.json()
    currentMovies=movieData.results
    totalPages= movieData.total_pages
    console.log(movieData ,"moviedata")
    displayMovies(movieData.results)
    console.log(movieData.results)
    disablePrevNxtBtn()
}
getPaginationMovieData(page)
function displayMovies(movies){
    const movieContainer=document.querySelector(".movie-row")
    movieContainer.innerHTML=""
    movies.forEach((movie)=>{
        const movieDiv=document.createElement("div")
        movieDiv.className= "col-6 col-md-2"
        movieDiv.innerHTML=`
        <div class="movie-box">
                <div class="movie-image">
                  <img
                    src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                    alt=""
                  />
                </div>

                <div class="d-flex flex-column">
                  <p class="movie-title p-2">${movie.title}</p>
                  <div class="d-flex gap-1 movie-detail">
                    <p>${movie.vote_average}</p>
                    <p>${movie.release_date}</p>
                    <p><i class="fa-heart like-btn ${likeArray.some(m=>m.id==movie.id)?'fa-solid' : 'fa-regular'}" data-id="${movie.id}"></i></p>
                
                  </div>
                </div>
              </div>
        `
        movieContainer.appendChild(movieDiv)
    })
    const like_btn=document.querySelectorAll(".like-btn")
like_btn.forEach(btn=>{
    btn.addEventListener("click",function(){
    const movieId =this.dataset.id
    const selectedMovies= movies.find(m=>m.id == movieId)
    if(!likeArray.some(m=>m.id ==movieId)){
        likeArray.push(selectedMovies)
    }
    console.log("Liked Movies:", likeArray)
    this.classList.remove("fa-regular")
    this.classList.add("fa-solid")
    })
})
 
}
prev_btn.addEventListener("click",function(){
    if(page>1){
        page--
        getPaginationMovieData(page)
    }
})
nxt_btn.addEventListener("click",function(){
        page++
        getPaginationMovieData(page)
})
function disablePrevNxtBtn(){
        prev_btn.disabled = page === 1  
        nxt_btn.disabled =page === totalPages
}
favorites.addEventListener("click",function(){
    displayMovies(likeArray)
})

all_btn.addEventListener("click",function (){
    getPaginationMovieData(page)
})
search_btn.addEventListener("click",function(){
   const searchValue =searchInput.value.toLowerCase().trim()
   searchInput.value=""
   const filteredValue=currentMovies.filter(movie=>
    movie.title.toLowerCase().includes(searchValue)
   )
   if(filteredValue.length>0){
    displayMovies(filteredValue)
    
   } else{
  document.querySelector(".movie-row").innerHTML=`
  <h4>No Movie Present </h4>
  `
   }
})
//sorting logic
sort_date.addEventListener("click",function(){
    const sortedDateData=[...currentMovies].sort((a,b)=>{
        return new Date(b.release_date)-new Date(a.release_date)
    })
    displayMovies(sortedDateData)
})

sortby_rating.addEventListener("click",function(){
    const rateSortedMovie=[...currentMovies].sort((a,b)=>{
        return b.vote_average-a.vote_average
    })
    displayMovies(rateSortedMovie)
})
reset.addEventListener("click",function(){
    displayMovies(currentMovies)
})




