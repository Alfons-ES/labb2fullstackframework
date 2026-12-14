Uppgiften gick ut på att skapa en webbtjänst för att hantera data i form av något fritidsintresse man har. Jag valde böcker.

Hantering av data sker via en REST-webbtjänst med full CRUD-funktionalitet (Create Read Update Delete).

Video:
https://youtu.be/-97ts2kNuVU

Ladda hem projektet och med hjälp av program som tex postman kan du använda kommandonen nedan för att testköra programmet.
GET för http://localhost:3000/books ger tex allt som finns i databasen. Med PUT behöver du skriva det som ska in. name: "LOTR" tex.

commandon: 
GET alla 
http://localhost:3000/books
GET en 
http://localhost:3000/books/ID
POST 
http://localhost:3000/books
PUT 
http://localhost:3000/books/ID
DELETE 
http://localhost:3000/books/ID
