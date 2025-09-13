const saveInputButtonEl = document.querySelector("#input-btn");
const deleteAllButtonEl = document.querySelector('#delete-btn');
const saveTabButtonEl = document.querySelector("#save-btn");
const inputEl = document.querySelector("#input-el");
const ulEl = document.querySelector("#ul-el");
const listFromLocalStorage = JSON.parse(localStorage.getItem("list"));
let list = [];


if(listFromLocalStorage) {
    list = listFromLocalStorage;
    renderList(list);
}

function renderList(leads) {

    var listItems = "";
    for(var i = 0 ; i < leads.length ; i++) {
        // listItems += '<li><a href="' + list[i] + '" target="_blank">' + list[i] + '</a></li>';

        // or by using template strings

        listItems += `<li>
                        <a href= "${leads[i]}" target="_blank">
                            ${leads[i]}
                        </a>
                    </li>
        `


        // or
        // create element
        // set text content
        // append to ul
    
        // const li = document.createElement("li")
        // li.textContent = list[i]
        // ulEl.append(li) 
    }
    ulEl.innerHTML = listItems;
}

saveInputButtonEl.addEventListener("click", function () {
    list.push(inputEl.value);
    inputEl.value = "";
    
    localStorage.setItem("list", JSON.stringify(list));
    renderList(list);
});


// saveTabButtonEl.addEventListener("click", function () {    
//     chrome.tabs.query({ active: true, lastFocusedWindow: true }, tabs => {
//         let url = tabs[0].url;
//         list.push(url);
//         console.log(url);
        
//         localStorage.setItem("list", JSON.stringify(list));
//         renderList(list);
//     });

// });

saveTabButtonEl.addEventListener("click", function(){    
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
        list.push(tabs[0].url)
        localStorage.setItem("list", JSON.stringify(list) )
        renderList(list)
    })
})


deleteAllButtonEl.addEventListener("dblclick", function () {
    localStorage.clear();
    list = [];
    renderList(list);
});




