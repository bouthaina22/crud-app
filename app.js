let titel = document.getElementById('titel');
let price = document.getElementById('price'); 
let texes = document.getElementById('texes');
let abs = document.getElementById('abs');
let discount = document.getElementById('discount');
let total = document.getElementById('total'); 
let count = document.getElementById('count'); 
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp;

// 🔹 get total
function getTotal(){
    if(price.value != ''){
        let result = (+price.value + +texes.value + +abs.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#38b71e';
    } else {
        total.innerHTML = '';
        total.style.background =  '#8F2974';
    }
}

// 🔹 create product
let datapro;

if(localStorage.product != null){
    datapro = JSON.parse(localStorage.product);
} else {
    datapro = [];
}

submit.onclick = function(){
    let newpro = {
        titel: titel.value,
        price: price.value,
        texes: texes.value,
        abs: abs.value,
        count: +count.value,
        discount: discount.value,
        total: total.innerHTML,
        category: category.value,
    };

    if(titel.value != ''){

        if(mood === 'create'){
            if(newpro.count > 1){
                for(let i = 0; i < newpro.count; i++){
                    datapro.push(newpro);
                }
            } else {
                datapro.push(newpro);
            }
        } else {
            datapro[tmp] = newpro;
            mood = 'create';
            submit.innerHTML = "Create";
            count.style.display = 'block';
        }

        localStorage.setItem('product', JSON.stringify(datapro));
        cleardata();
        showdata();
    }
};

// 🔹 clear inputs
function cleardata(){
    titel.value = '';
    price.value = '';
    texes.value = '';
    abs.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

// 🔹 show data
function showdata(){
    getTotal();

    let table = '';
    for(let i = 0; i < datapro.length; i++){
        table += `
        <tr>
            <td>${i}</td>
            <td>${datapro[i].titel}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].texes}</td>
            <td>${datapro[i].abs}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="updeatdata(${i})">update</button></td>
            <td><button onclick="deletdata(${i})">delete</button></td>
        </tr>`;
    }

    document.getElementById('tbody').innerHTML = table;
    document.getElementById('all').textContent = datapro.length;
}

showdata();

// 🔹 delete
function deletdata(i){
    datapro.splice(i,1);
    localStorage.product = JSON.stringify(datapro);
    showdata();
}

// 🔹 update
function updeatdata(i){
    titel.value = datapro[i].titel;
    price.value = datapro[i].price;
    texes.value = datapro[i].texes;
    abs.value = datapro[i].abs;
    discount.value = datapro[i].discount;
    category.value = datapro[i].category;

    getTotal();

    submit.innerHTML = 'Update';
    mood = 'update';
    tmp = i;

    count.style.display = 'none';

    scroll({
        top: 0,
        behavior: "smooth",
    });
}

// 🔹 search
let searchmood = 'title';

function getsearchmood(id){
    let search = document.getElementById('search');

    if(id == 'SearchTitle'){
        searchmood = 'title';
    } else {
        searchmood = 'category';
    }

    search.value = '';
    search.focus();
    showdata();
}

function searchdata(value){
    let table = '';

    for(let i = 0; i < datapro.length; i++){

        if(searchmood == 'title'){
            if(datapro[i].titel.toLowerCase().includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${datapro[i].titel}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].texes}</td>
                    <td>${datapro[i].abs}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updeatdata(${i})">update</button></td>
                    <td><button onclick="deletdata(${i})">delete</button></td>
                </tr>`;
            }
        } else {
            if(datapro[i].category.toLowerCase().includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${datapro[i].titel}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].texes}</td>
                    <td>${datapro[i].abs}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updeatdata(${i})">update</button></td>
                    <td><button onclick="deletdata(${i})">delete</button></td>
                </tr>`;
            }
        }
    }

    document.getElementById('tbody').innerHTML = table;
}