const categoriesCall = () => {
    fetch('https://news-api-fs.vercel.app/api/categories')
.then(res => res.json())
.then(data => categoryDisplay(data.categories))
.catch=(err)=>{
    console.log(err)
}
}


const categoryDisplay = (categories) => {
    const categoriesContainer = document.getElementById('categories-container')
    categoriesContainer.innerHTML = ""
    for (const category of categories) {
        categoriesContainer.innerHTML += `<li id = "${category.id}" class="hover:border-b-4 border-red-600">${category.title}</li>`
        
    }

    categoriesContainer.addEventListener('click',(e) => {

        const allLi = document.querySelectorAll('li')
        allLi.forEach(li => {
            li.classList.remove('border-b-4')
        });

        if(e.target.localName === 'li'){
            e.target.classList.add('border-b-4')
            categoriesNews(e.target.id)

        }
    })
}

const categoriesNews = (id) => {
    fetch(`https://news-api-fs.vercel.app/api/categories/${id}`)
    .then(res => res.json())
    .then(data => categoriesNewsDisplay(data.articles))
    .catch=(err)=>{
    console.log(err)
}


}

const categoriesNewsDisplay = (news) => {
    console.log(news)
}

categoriesCall()