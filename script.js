const categoriesCall = () => {
    fetch('https://news-api-fs.vercel.app/api/categories')
.then(res => res.json())
.then(data => categoryDisplay(data.categories))
.catch=(err)=>{
    console.log(err)
}
}
categoriesCall()

const categoryDisplay = (categories) => {
    const categoriesContainer = document.getElementById('categories-container')
    categoriesContainer.innerHTML = ""
    for (const category of categories) {
        categoriesContainer.innerHTML += `<li class="hover:border-b-4 border-red-600">${category.title}</li>`
        
    }
}