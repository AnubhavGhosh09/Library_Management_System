# Library_Management_System

# Routes and the endpoints
## /users
GET: All list of users
POST: Create/Register new 

## /users{id}
GET: Get user by id
PUT: Updating user by their id
DELETE: Deleting by id (Check for penalty)

## /users/subscription-details/{id}
GET: user subs details
    >> Date of subs
    >> Validity
    >> Fine if any?

## /books
GET: All books
POST: Add a new book


## /books/{id}
GET: Book by id
PUT: Update book by id
DELETE: Delete book by id


## /books/issued
GET: Get all issued books

## /books/issued/withFine
GET: Get all issued books with fine

### Subscription Types
   >> Basic(3 months)
   >> Standard(6 months)
   >> Premium(12 months)

   > > If a user misses the renewal date, then user should be collected with $100.
   > > If a user misses his subscription, then user expected to pay $100.
   > > If a user misses both renewal subscription, then the collected $100 should be $200.