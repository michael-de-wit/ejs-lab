const express = require('express');
const app = express();

// Data
const RESTAURANT = {
    name: 'The Green Byte Bistro',
    isOpen: true,
    address: '742 Evergreen Rd, Mapleview, OS 45502',
    phone: '555-321-9876',
    menu: [
        {
            id: 1,
            name: 'Quantum Quinoa Mushroom Burger',
            price: 13.00,
            rating: 4,
            category: 'mains',
            details: 'A vegetarian burger made with a quinoa and mushroom patty, it will take you to another realm.'
        },
        {
            id: 2,
            name: 'Binary Berry Cheesecake',
            price: 10.11,
            rating: 3,
            category: 'desserts',
            details: 'A creamy cheesecake bursting with flavor. A mix of berries in every byte.'
        },
        {
            id: 3,
            name: 'Recursive Rigatoni',
            price: 17.00,
            rating: 5,
            category: 'mains',
            details: 'A classic rigatoni pasta dish, layered with rich tomato sauce and herbs. You\'ll keep coming back for more.'
        },
        {
            id: 4,
            name: 'Pumpkin Pi Squared',
            price: 3.14,
            rating: 5,
            category: 'desserts',
            details: 'A delightful pumpkin dessert, squared and spiced to perfection.'
        },
        {
            id: 5,
            name: 'Fibonacci String Bean Fries',
            price: 11.23,
            rating: 5,
            category: 'sides',
            details: 'Crispy and lightly seasoned string bean fries, served in a pattern for a fun twist.'
        }
    ]
}

const restaurantName = RESTAURANT.name;
const restaurantAddress = RESTAURANT.address;
const restaurantPhone = RESTAURANT.phone;
const restaurantMenuArray = RESTAURANT.menu;

let categoryMenuArray = restaurantMenuArray;

let RestaurantOpenClosedStatus = ``

app.get('/', (req, res) => {
    if (RESTAURANT.isOpen) {
        RestaurantOpenClosedStatus = `Yes we are open!`
    } else if (!RESTAURANT.isOpen) {
        RestaurantOpenClosedStatus = `Sorry, we are closed.`
    }

    res.render('home.ejs', {
        restaurantNameObj: restaurantName,
        restaurantAddressObj: restaurantAddress,
        restaurantArrayObj: RESTAURANT,
        msg: `<h2>${RestaurantOpenClosedStatus}</h2>
              <p><b>Location</b>: ${restaurantAddress}</p>
              <p><b>Phone</b>: ${restaurantPhone}</p>
             `
    });
});

app.get(`/menu`, (req, res) => {
    res.render(`menu.ejs`, {
        restaurantMenuArrayObj: restaurantMenuArray
    })
})

app.get(`/menu/:category`, (req, res) => {

    if (req.params.category === 'sides') {
        let categoryName = (req.params.category).substring(0,1).toUpperCase() + (req.params.category).substring(1)
        console.log(categoryName);
        sidesMenuArray = categoryMenuArray.filter(item => item.category === 'sides')
        // console.log(categoryMenuArray[0]);
        res.render(`category.ejs`, {
            categoryTitleObj: categoryName,
            categoryMenuArrayObj: sidesMenuArray
        })
    } else if (req.params.category === 'mains') {
        let categoryName = (req.params.category).substring(0,1).toUpperCase() + (req.params.category).substring(1)
        console.log(categoryName);
        mainsMenuArray = categoryMenuArray.filter(item => item.category === 'mains')
        // console.log(categoryMenuArray[0]);
        res.render(`category.ejs`, {
            categoryTitleObj: categoryName,
            categoryMenuArrayObj: mainsMenuArray
        })
    } else if (req.params.category === 'desserts') {
        let categoryName = (req.params.category).substring(0,1).toUpperCase() + (req.params.category).substring(1)
        dessertsMenuArray = categoryMenuArray.filter(item => item.category === 'desserts')
        // console.log(categoryMenuArray[0]);
        res.render(`category.ejs`, {
            categoryTitleObj: categoryName,
            categoryMenuArrayObj: dessertsMenuArray
        })
    }
})



app.listen(3000);
