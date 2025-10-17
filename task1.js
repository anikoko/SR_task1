const products_starter = [
    {
        productName: "HL Road Frame - Black, 58",
        productNumber: "FR-R92B-58",
        colour: "Black",
        listPrice: 900,
        modifiedDate: "2021-11-11"
    },
    {
        productName: "HL Mountain Frame - Silver, 41",
        productNumber: "FR-M945-42",
        colour: "Silver",
        listPrice: 1364.5,
        modifiedDate: "2022-08-16"
    },
    {
        productName: "HL Road Frame - Red, 62",
        productNumber: "FR-R92R-62",
        colour: "Red",
        listPrice: 1431.5,
        modifiedDate: "2022-02-13"
    },
    {
        productName: "HL Mountain Frame - Black, 62",
        productNumber: "FR-R94B-42",
        colour: "Black",
        listPrice: 1349.5,
        modifiedDate: "2021-10-30"
    }
] 

const tableBody = document.getElementById("table-body");

localStorage.setItem("products", JSON.stringify(products_starter));

let products = JSON.parse(localStorage.getItem("products"))

console.log(products)

function renderTable() {
    // tableBody.innerHTML = "";
    let isGrey = true;

    for (let i = 0; i < products.length; i++) {
        isGrey = !isGrey;
        const tr = document.createElement("tr");
        const productNameTd = document.createElement("td");
        const productNumberTd = document.createElement("td");
        const colourTd = document.createElement("td");
        const listPriceTd = document.createElement("td");
        const modifiedDateTd = document.createElement("td");
        const actionsTd = document.createElement("td");
        actionsTd.className = "actions-btns"
        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";  

        productNameTd.innerText = products[i].productName;
        productNumberTd.innerText = products[i].productNumber;
        colourTd.innerText = products[i].colour;
        listPriceTd.innerText = products[i].listPrice;
        modifiedDateTd.innerText = products[i].modifiedDate;
        editBtn.innerText = "Edit";
        deleteBtn.innerText = "Delete";

        tr.style.backgroundColor = isGrey ? "#f2f2f2" : "#ffffff";
        tr.style.border = "1px solid #e3e3e3"

        actionsTd.appendChild(editBtn);
        actionsTd.appendChild(deleteBtn);

        tr.appendChild(productNameTd);
        tr.appendChild(productNumberTd);
        tr.appendChild(colourTd);
        tr.appendChild(listPriceTd);
        tr.appendChild(modifiedDateTd);
        tr.appendChild(actionsTd);
        tableBody.appendChild(tr);
    }

};

function clickedAddProduct(){
    const addProductOverlay = document.getElementById('add-new-product-overlay')
    const newProductDiv = document.createElement("div")
    newProductDiv.id = "new-product-container"
    const headerDiv = document.createElement("div")
    headerDiv.className = 'header-container'
    const header = document.createElement('h2')
    const inputDiv = document.createElement('div')
    inputDiv.className = 'inputs-container'
    const nameLabel = document.createElement('label')
    const inputName = document.createElement('input')
    const numberLabel = document.createElement('label')
    const inputNumber = document.createElement('input')
    const colourLabel = document.createElement('label')
    const inputColour = document.createElement('input')
    const listPriceLabel = document.createElement('label')
    const inputlistPrice = document.createElement('input')
    const selectDateLabel = document.createElement('label')
    const inputSelectDate = document.createElement('input')

    const addProductBtn = document.createElement('button')
    addProductBtn.className = 'add-product-btn'
    addProductBtn.innerText = "Add Product"


    const closeDiv = document.createElement('div')
    closeDiv.className = "close-btn-containter"
    const closeBtn = document.createElement('button')
    closeBtn.className = 'close-btn'
    closeBtn.innerText = "Close"

    inputName.type = 'text'
    inputNumber.type = 'text'
    inputColour.type = 'text'
    inputlistPrice.type = 'number'
    inputSelectDate.type = 'date'

    header.innerText = "Add Product"
    nameLabel.innerText = "Name"
    numberLabel.innerText = "Product Number"
    colourLabel.innerText = "Colour"
    listPriceLabel.innerText = "List Price"
    selectDateLabel.innerText = "Select Date"

    inputName.placeholder = "Enter Product Name"
    inputNumber.placeholder = "Enter Product Number"
    inputName.placeholder = "Enter Product Name"
    inputColour.placeholder = "Enter Product Colour"
    inputlistPrice.placeholder = "Enter Price"
    inputSelectDate.placeholder = "dd/mm/yyyy"


    headerDiv.appendChild(header)

    inputDiv.appendChild(nameLabel)
    inputDiv.appendChild(inputName)
    inputDiv.appendChild(numberLabel)
    inputDiv.appendChild(inputNumber)
    inputDiv.appendChild(colourLabel)
    inputDiv.appendChild(inputColour)
    inputDiv.appendChild(listPriceLabel)
    inputDiv.appendChild(inputlistPrice)
    inputDiv.appendChild(selectDateLabel)
    inputDiv.appendChild(inputSelectDate)
    inputDiv.appendChild(addProductBtn)

    closeDiv.appendChild(closeBtn)

    newProductDiv.appendChild(headerDiv)
    newProductDiv.appendChild(inputDiv)
    newProductDiv.appendChild(closeDiv)

    addProductOverlay.appendChild(newProductDiv)

}

function createAddProductOverlay() {
    const overlay = document.getElementById("add-new-product-overlay");
    
    overlay.style.display = "block";
    clickedAddProduct();
}

function clearAddProductOverlay(){
    
}

function turnOffAddProductOverlay(){
    document.getElementById("add-new-product-overlay").style.display = "none";
    const addNewProductContainer = document.getElementById("new-product-container");
    addNewProductContainer.remove();
}

renderTable();

const overlay = document.getElementById("add-new-product-overlay");
const addNewProductContainer = document.getElementById("new-product-container");
overlay.addEventListener("click", turnOffAddProductOverlay);
addNewProductContainer.addEventListener("click", (e)=>{
    e.preventDefault();
    e.stopPropagation()
})



