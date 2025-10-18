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

localStorage.setItem("products", JSON.stringify(products_starter));
let products = JSON.parse(localStorage.getItem("products"))

function renderTable(prods) {
    let isGrey = true;

    const table = document.getElementById("table")
    const tableBody = document.getElementById('table-body');

    for (let i = 0; i < prods.length; i++) {
        isGrey = !isGrey;
        const tr = document.createElement("tr");
        tr.id = 'table-tr'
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
        
        deleteBtn.addEventListener("click", ()=>{
            deleteProduct(prods[i].productNumber)
        })

        editBtn.addEventListener("click", ()=>{
            createEditProductOverlay(i)
        })

        productNameTd.innerText = prods[i].productName;
        productNumberTd.innerText = prods[i].productNumber;
        colourTd.innerText = prods[i].colour;
        listPriceTd.innerText = prods[i].listPrice;
        modifiedDateTd.innerText = prods[i].modifiedDate;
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
    table.appendChild(tableBody)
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
    inputName.id = 'name-input'
    const numberLabel = document.createElement('label')
    const inputNumber = document.createElement('input')
    inputNumber.id = 'number-input'
    const colourLabel = document.createElement('label')
    const inputColour = document.createElement('input')
    inputColour.id = 'colour-input'
    const listPriceLabel = document.createElement('label')
    const inputlistPrice = document.createElement('input')
    inputlistPrice.id = 'list-price-input'
    const selectDateLabel = document.createElement('label')
    const inputSelectDate = document.createElement('input')
    inputSelectDate.id = 'select-date-input'

    const addProductBtn = document.createElement('button')
    addProductBtn.className = 'add-product-btn'
    addProductBtn.id = 'add-product-btn-id'
    addProductBtn.innerText = "Add Product"

    const closeDiv = document.createElement('div')
    closeDiv.className = "close-btn-containter"
    const closeBtn = document.createElement('button')
    closeBtn.className = 'close-btn'
    closeBtn.id = 'close-btn-id'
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

function turnOffAddProductOverlay(){
    document.getElementById("add-new-product-overlay").style.display = "none";
    document.getElementById("new-product-container").remove();
}

function createAddProductOverlay() {
    const overlay = document.getElementById("add-new-product-overlay");
    overlay.style.display = "block";
    
    clickedAddProduct();
    
    document.getElementById('add-product-btn-id').addEventListener("click", addNewProduct)

    overlay.addEventListener("click", turnOffAddProductOverlay);
    const addNewProductContainer = document.getElementById("new-product-container");
    addNewProductContainer.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    const closeBtn = document.getElementById('close-btn-id')
    closeBtn.addEventListener("click", turnOffAddProductOverlay)
}

function clearTable(){
    const oldTbody = document.getElementById("table-body").remove()
    if (oldTbody) oldTbody.remove();

    const newTbody = document.createElement("tbody");
    newTbody.id = "table-body";
    document.getElementById("table").appendChild(newTbody);
}

function addNewProduct(){
    const nameInput = document.getElementById('name-input')
    const numberInput = document.getElementById('number-input')
    const colourInput = document.getElementById('colour-input')
    const listPriceInput = document.getElementById('list-price-input')
    const selectDateInput = document.getElementById('select-date-input')

    if (nameInput.value == "" ||
        numberInput.value == "" ||
        colourInput.value == "" ||
        listPriceInput.value == "" ||
        selectDateInput.value == ""
    ){ 
        alert("All fields must be filled in")
    } else {
        const newProduct = {
            productName: nameInput.value,
            productNumber: numberInput.value,
            colour: colourInput.value,
            listPrice: listPriceInput.value,
            modifiedDate: selectDateInput.value,
        };
    
        products.push(newProduct)
        localStorage.setItem("products", JSON.stringify(products));
    
        console.log(products)
        turnOffAddProductOverlay()
        clearTable()
        renderTable(products) 
    }
}

function deleteProduct(productNumber){
    products = products.filter((product)=>product.productNumber != productNumber)
    localStorage.setItem("products", JSON.stringify(products));
    clearTable()
    renderTable(products) 
}

function turnOffEditProductOverlay(){
    document.getElementById("edit-product-overlay").style.display = "none";
    document.getElementById("edit-product-container").remove();
}

function clickedEditProduct(productIndex) {
    const editProductOverlay = document.getElementById('edit-product-overlay')
    const editProductDiv = document.createElement("div")
    editProductDiv.id = "edit-product-container"
    const headerDiv = document.createElement("div")
    headerDiv.className = 'header-container'
    const header = document.createElement('h2')
    const inputDiv = document.createElement('div')
    inputDiv.className = 'inputs-container'
    const nameLabel = document.createElement('label')
    const inputName = document.createElement('input')
    inputName.id = 'name-input'
    const numberLabel = document.createElement('label')
    const inputNumber = document.createElement('input')
    inputNumber.id = 'number-input'
    const colourLabel = document.createElement('label')
    const inputColour = document.createElement('input')
    inputColour.id = 'colour-input'
    const listPriceLabel = document.createElement('label')
    const inputlistPrice = document.createElement('input')
    inputlistPrice.id = 'list-price-input'
    const selectDateLabel = document.createElement('label')
    const inputSelectDate = document.createElement('input')
    inputSelectDate.id = 'select-date-input'

    const editProductBtn = document.createElement('button')
    editProductBtn.className = 'add-product-btn'
    editProductBtn.id = 'add-product-btn-id'
    editProductBtn.innerText = "Edit Product"

    const closeDiv = document.createElement('div')
    closeDiv.className = "close-btn-containter"
    const closeBtn = document.createElement('button')
    closeBtn.className = 'close-btn'
    closeBtn.id = 'close-btn-id'
    closeBtn.innerText = "Close"

    inputName.type = 'text'
    inputNumber.type = 'text'
    inputColour.type = 'text'
    inputlistPrice.type = 'number'
    inputSelectDate.type = 'date'

    header.innerText = "Edit Product"
    nameLabel.innerText = "Name"
    numberLabel.innerText = "Product Number"
    colourLabel.innerText = "Colour"
    listPriceLabel.innerText = "List Price"
    selectDateLabel.innerText = "Select Date"

    const productToEdit = products[productIndex]
    inputName.value = productToEdit.productName
    inputNumber.value = productToEdit.productNumber
    inputColour.value = productToEdit.colour
    inputlistPrice.value = productToEdit.listPrice
    inputSelectDate.value = productToEdit.modifiedDate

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
    inputDiv.appendChild(editProductBtn)

    closeDiv.appendChild(closeBtn)

    editProductDiv.appendChild(headerDiv)
    editProductDiv.appendChild(inputDiv)
    editProductDiv.appendChild(closeDiv)

    editProductOverlay.appendChild(editProductDiv)
}

function createEditProductOverlay(productIndex) {
    const overlay = document.getElementById("edit-product-overlay");
    overlay.style.display = "block";
    
    clickedEditProduct(productIndex);
    
    document.getElementById('add-product-btn-id').addEventListener("click", () => saveEditedProduct(productIndex));

    overlay.addEventListener("click", turnOffEditProductOverlay);
    const editProductContainer = document.getElementById("edit-product-container");
    editProductContainer.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    const closeBtn = document.getElementById('close-btn-id')
    closeBtn.addEventListener("click", turnOffEditProductOverlay)
}

function saveEditedProduct(productIndex){
    const nameInput = document.getElementById('name-input')
    const numberInput = document.getElementById('number-input')
    const colourInput = document.getElementById('colour-input')
    const listPriceInput = document.getElementById('list-price-input')
    const selectDateInput = document.getElementById('select-date-input')

    if (nameInput.value == "" ||
        numberInput.value == "" ||
        colourInput.value == "" ||
        listPriceInput.value == "" ||
        selectDateInput.value == ""
    ){ 
        alert("All fields must be filled in")
    } else {
        products[productIndex] = {
            productName: nameInput.value,
            productNumber: numberInput.value,
            colour: colourInput.value,
            listPrice: listPriceInput.value,
            modifiedDate: selectDateInput.value,
        };
    
        localStorage.setItem("products", JSON.stringify(products));
    
        console.log(products)
        turnOffEditProductOverlay()
        clearTable()
        renderTable(products) 
    }
}

function clearComingSoonPage(){
    const title = document.getElementById('title')
    const container = document.getElementById('container')
    if (title != null && container != null){
        title.remove()
        container.remove()
    }
}

function createProductsSkeleton(){
    const productsDiv = document.createElement("div");
    productsDiv.className = "products";
    productsDiv.id = "products";


    const headerDiv = document.createElement("div");
    headerDiv.className = "products-header";

    const h1 = document.createElement("h1");
    h1.textContent = "Products";

    const showFilterBtn = document.createElement("button");
    showFilterBtn.className = "show-filter-btn";
    showFilterBtn.textContent = "Show Filter";

    headerDiv.appendChild(h1);
    headerDiv.appendChild(showFilterBtn);

    const createBtnContainer = document.createElement("div");
    createBtnContainer.className = "create-new-product-btn-container";

    const createBtn = document.createElement("button");
    createBtn.className = "create-new-product-btn";
    createBtn.textContent = "Create New Product";
    createBtn.setAttribute("onclick", "createAddProductOverlay()");

    createBtnContainer.appendChild(createBtn);

    productsDiv.appendChild(headerDiv);
    productsDiv.appendChild(createBtnContainer);

    const productsContainer = document.createElement("div");
    productsContainer.className = "products-container";
    productsContainer.id = "products-container";


    const table = document.createElement("table");
    table.id = "table";

    const thead = document.createElement("thead");
    const tr = document.createElement("tr");

    const headers = [
    "Product Name",
    "Product Number",
    "Colour",
    "List Price",
    "Modified Date",
    "Actions"
    ];

    headers.forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    tr.appendChild(th);
    });

    const tableBody = document.createElement('tbody');
    tableBody.id = "table-body"

    thead.appendChild(tr);
    table.appendChild(thead);
    table.appendChild(tableBody)
    productsContainer.appendChild(table);

    document.body.appendChild(productsDiv);
    document.body.appendChild(productsContainer);
}

function deleteProductsSkeleton(){
    const productsDiv = document.getElementById('products')
    const productsContainer = document.getElementById('products-container')
    if (productsDiv != null && productsContainer != null){
        productsDiv.remove()
        productsContainer.remove()
    }
}

function displayProducts(){ 
    const table = document.getElementById('table')
    if (!table) {createProductsSkeleton()}
    
    clearTable()
    clearComingSoonPage()
    renderTable(products);
}

createProductsSkeleton()
renderTable(products);

function comingSoon(pageName){
    clearComingSoonPage()
    deleteProductsSkeleton()
    const comingSoonPage = document.getElementById('coming-soon-page')

    const title = document.createElement('h1')
    title.innerText = `${pageName} page`
    title.id = 'title'
    const container = document.createElement('div')
    container.id = 'container'
    container.className = 'coming-soon-container'
    const img = document.createElement('img')
    img.src = 'comingsoon.png'
    const backToProductsBtn = document.createElement('button')
    backToProductsBtn.className = 'back-to-products-btn'
    backToProductsBtn.innerText = 'Back To Products'

    backToProductsBtn.addEventListener("click", ()=>{
        displayProducts()
    })

    container.appendChild(img)
    container.appendChild(backToProductsBtn)
    comingSoonPage.appendChild(title)
    comingSoonPage.appendChild(container)
}