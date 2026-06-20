# CodeAlpha Restaurant Management System

A Restaurant Management System API built using Node.js, Express.js, MongoDB, and Mongoose. This application helps manage restaurant operations including menu items, customer orders, table reservations, and inventory management through RESTful APIs.

## Features

* Manage menu items
* Manage restaurant tables
* Create and manage reservations
* Place and track customer orders
* Manage inventory stock
* Table availability checking
* Order status management
* RESTful API implementation
* Environment variable configuration using dotenv

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* Dotenv
* CORS

## Project Structure

```text
RestaurantManagementSystem/
│
├── models/
│   ├── MenuItem.js
│   ├── Order.js
│   ├── Table.js
│   ├── Reservation.js
│   └── Inventory.js
│
├── routes/
│   ├── menuRoutes.js
│   ├── orderRoutes.js
│   ├── tableRoutes.js
│   ├── reservationRoutes.js
│   └── inventoryRoutes.js
│
├── server.js
├── package.json
├── .env
├── .gitignore
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/AungKoKoLatt18/RestaurantManagementSystem.git
cd RestaurantManagementSystem
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### Run Application

```bash
node server.js
```

or

```bash
npx nodemon server.js
```

Server will start on:

```text
http://localhost:5000
```

## API Endpoints

### Menu Management

| Method | Endpoint      | Description         |
| ------ | ------------- | ------------------- |
| POST   | /api/menu     | Add menu item       |
| GET    | /api/menu     | Get all menu items  |
| GET    | /api/menu/:id | Get menu item by ID |
| PUT    | /api/menu/:id | Update menu item    |
| DELETE | /api/menu/:id | Delete menu item    |

### Table Management

| Method | Endpoint        | Description     |
| ------ | --------------- | --------------- |
| POST   | /api/tables     | Add table       |
| GET    | /api/tables     | Get all tables  |
| GET    | /api/tables/:id | Get table by ID |
| PUT    | /api/tables/:id | Update table    |
| DELETE | /api/tables/:id | Delete table    |

### Reservation Management

| Method | Endpoint              | Description           |
| ------ | --------------------- | --------------------- |
| POST   | /api/reservations     | Create reservation    |
| GET    | /api/reservations     | Get all reservations  |
| GET    | /api/reservations/:id | Get reservation by ID |
| DELETE | /api/reservations/:id | Cancel reservation    |

### Order Management

| Method | Endpoint        | Description         |
| ------ | --------------- | ------------------- |
| POST   | /api/orders     | Place order         |
| GET    | /api/orders     | Get all orders      |
| GET    | /api/orders/:id | Get order by ID     |
| PUT    | /api/orders/:id | Update order status |
| DELETE | /api/orders/:id | Delete order        |

### Inventory Management

| Method | Endpoint           | Description              |
| ------ | ------------------ | ------------------------ |
| POST   | /api/inventory     | Add inventory item       |
| GET    | /api/inventory     | Get all inventory items  |
| GET    | /api/inventory/:id | Get inventory item by ID |
| PUT    | /api/inventory/:id | Update inventory item    |
| DELETE | /api/inventory/:id | Delete inventory item    |

## Testing

You can test the API using:

* Postman
* Thunder Client
* Insomnia

### Example: Add Menu Item

**POST** `/api/menu`

```json
{
  "name": "Cheese Burger",
  "price": 8,
  "category": "Fast Food",
  "available": true
}
```

### Example: Create Reservation

**POST** `/api/reservations`

```json
{
  "customerName": "John",
  "tableId": "TABLE_ID",
  "reservationTime": "2026-06-21T18:00:00"
}
```

### Example: Place Order

**POST** `/api/orders`

```json
{
  "customerName": "John",
  "items": [
    {
      "menuItemId": "MENU_ITEM_ID",
      "quantity": 2
    }
  ],
  "totalAmount": 16
}
```

## Author

**Aung Ko Ko Latt**

Computer Engineering Student

## Internship

This project was developed as part of the Backend Development Internship at CodeAlpha.
