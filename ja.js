let title= document.getElementById("title");
let price= document.getElementById("price");
let taxes= document.getElementById("taxes");
let ads= document.getElementById("ads");
let discount= document.getElementById("discount");
let total= document.getElementById("total");
let count= document.getElementById("count");
let category= document.getElementById("category");
let create =document.getElementById("create");


let createvsUpdate = 'create' ;
let tmp;

function getTotal() {

if(price.value != "")
{
let result=(+price.value+  +taxes.value + +ads.value)- +discount.value;
total.innerHTML=`total:${result}`;
 total.style.background='#ff9800';
}
else{
    total.innerHTML=`total:${" "}`;
    total.style.background='#d32f2f ';
}}





let datapro =[];
if(localStorage.prodact != null){
    datapro = JSON.parse(localStorage.prodact);
} else
    { datapro = [];}  


// create
create.onclick =function(){
   let newpro = {
    title:title.value,
    price:price.value,
    taxes:taxes.value,
    ads:ads.value,
    discount:discount.value,
    total:(+price.value + +taxes.value + +ads.value) - +discount.value,
    count:count.value,
    category:category.value,

}
if(title.value != '' && price.value !='' && taxes.value !='' && category.value != ''){
    if(createvsUpdate === 'create'){
    if(newpro.count>1){
    for(let j=0 ; j< newpro.count;j++){
        datapro.push(newpro);
    }

}else{datapro.push(newpro);};
}else{clearData();
    datapro[tmp]=newpro;
    count.style.display="";
    create.innerHTML="create";
    createvsUpdate="create";
}
}
    




localStorage.setItem('prodact', JSON.stringify(datapro))

showData();

}


// delete data
function clearData(){
    title.value="";
    price.value="";
    taxes.value="";
    ads.value="";
    discount.value="";
    total.innerHTML="";
    count.value="";
    category.value="";

}

// read
function showData(){
     getTotal();
    let table= '';
    for(let i=0;i < datapro.length;i++){
        table += `             <tr>
                            <td>${i+1}</td>
                            <td>${datapro[i].title}</td>
                            <td>${datapro[i].price}</td>
                            <td>${datapro[i].taxes}</td>
                            <td>${datapro[i].ads}</td>
                            <td>${datapro[i].discount}</td>
                            <td>${datapro[i].total}</td>
                            <td>${datapro[i].category}</td>
                            <td><button onclick="updatebtn(${i})" class="update-btn">UPDATE</button></td>
                            <td><button onclick="deleteData(${i})" class="delete-btn">DELETE</button></td>
                        </tr>
            
                        </tr>`

    }
    document.getElementById('tbody').innerHTML = table;
    let btnDeleteAll = document.getElementById('btndelete');
if(datapro.length>0){
    btnDeleteAll.innerHTML = ` <button onclick="deleteAll()" class="delete-all">delete all(${datapro.length})</button> `
   
}else{ btnDeleteAll.innerHTML='';
    }; 

}
showData();
// delete 
function deleteData(i){
    datapro.splice(i,1);
    localStorage.prodact= JSON.stringify(datapro);
    showData();

}


    function deleteAll(){
        localStorage.clear();
        datapro.splice(0);
        showData();

    }

    function updatebtn(i){  
        title.value=datapro[i].title;
        price.value=datapro[i].price;
        taxes.value=datapro[i].taxes;
        ads.value=datapro[i].ads;
        discount.value=datapro[i].discount;
        category.value=datapro[i].category;
        count.style.display="none";
        create.innerHTML='update';
         tmp= i;
        
         createvsUpdate ='update';
         getTotal();
         scroll ({ top:0,
                 behavior:"smooth" }        
         )
        
    }
    // SEARCH
    let searchMood ="title";
    function searchData(id){
        let search =document.getElementById('search');
        if(id == 'searchByTitle')
       {searchMood ="title";
        search.placeholder ='search by title';
        
    }else{
        searchMood ="category";
        search.placeholder ='search by category';

       }
       search.focus()
      
    }

    function searchData2(value){let table='';
        if(searchMood == 'title'){
            
            for(let i=0 ; i<datapro.length;i++){
               if (datapro[i].title.includes(value)){
                    table+=    ` <tr>
                            <td>${i}</td>
                            <td>${datapro[i].title}</td>
                            <td>${datapro[i].price}</td>
                            <td>${datapro[i].taxes}</td>
                            <td>${datapro[i].ads}</td>
                            <td>${datapro[i].discount}</td>
                            <td>${datapro[i].total}</td>
                            <td>${datapro[i].category}</td>
                            <td><button onclick="updatebtn(${i})" class="update-btn">UPDATE</button></td>
                            <td><button onclick="deleteData(${i})" class="delete-btn">DELETE</button></td>
                        </tr>
            
                       `
               }

            }
        }else{
            for(let i=0 ; i<datapro.length;i++){
               if (datapro[i].category.includes(value)){
                    table+=    ` <tr>
                            <td>${i}</td>
                            <td>${datapro[i].title}</td>
                            <td>${datapro[i].price}</td>
                            <td>${datapro[i].taxes}</td>
                            <td>${datapro[i].ads}</td>
                            <td>${datapro[i].discount}</td>
                            <td>${datapro[i].total}</td>
                            <td>${datapro[i].category}</td>
                            <td><button onclick="updatebtn(${i})" class="update-btn">UPDATE</button></td>
                            <td><button onclick="deleteData(${i})" class="delete-btn">DELETE</button></td>
                        </tr>
            
                        `
               }

            }

        }
        document.getElementById('tbody').innerHTML=table;
        

    }