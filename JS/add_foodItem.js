let formElement = document.getElementById('foodItemForm') ;
formElement.addEventListener('submit',(event)=> {
    event.preventDefault();
    let name = document.getElementById('fname').value ;
    let description = document.getElementById('desc').value ;
    let inStock = document.getElementById('instock').checked ? "Yes" : "No" ;
    let isVeg = document.getElementById('isVeg').checked ? "Yes" : "No" ;
    let category = document.getElementById('category').value ;
    let cuisine = document.getElementById('cuisine').value ;
    let foodImage = document.getElementById('foodimg').value ;
    
    if (category === "" || cuisine === "") {
        alert('Please select a valid category and cuisine');
        return ;
    }
    let newFoodItem = {
        name,
        description,
        inStock,
        isVeg,
        category,
        cuisine,
        foodImage
    };
    console.log("Food Item Details:", newFoodItem);
    formElement.reset() ;
    let queryString = new URLSearchParams(newFoodItem).toString() ;
    window.location.href = "./list_fooditems.html?" + queryString ;
});