# Database testing - step by step 

## What is a database? 
A database is an organized collection of data that is going to help us to access, review, and update the information in a rapid and coherent manner. 

## What is RDBMS? 
RDBMS stands for Relational Database Management System. Mainly, RDBMS is going to talk about maintaining the data in multiple tables and connecting each and every table by maintaining a common column. 

## What is SQL? 
SQL stands for Structured Query Language. SQL is a programming language that we are going to use to communicate with our database. By using SQL, we can perform CRUD operations inside the database. 

## What does it mean, CRUD operations? 
- C Refers to create operations. => CREATE , INSERT
- R Refers to read operations. => SELECT
- U Refers to update operations. => ALTER, UPDATE
- D Refers to delete operations. => DROP , DELETE

## SQL Programming Basics 

* SQL is not a case-sensitive programming language. 

## Datatypes in SQL ?

## Numerical data types (Data types used to store numbers with decimals and without decimals)

SMALLINT => Store numbers without decimals from -32,768 to +32,767. 
INTEGER => Store numbers without decimals from -2147483648 to +2147483647
BIGINT => Store numbers without decimals from a -19-digit number to a +19-digit number. 

FLOAT => It can store numbers with decimals up to 6 decimal points. 
DOUBLE => It can store numbers with decimals up to 15 decimal points. 
DECIMAL => It can store numbers with decimals, roughly 16k decimal points. 

SMALLSERIAL => It can store only positive numbers without decimals, from 1 to 32,767. 
SERIAL => It can store only positive numbers without decimals, from 1 to 2147483647
BIGSERIAL => It can store only positive numbers without decimals, from 1 to +19 digit number

## Character data types (the data types used to store text values)

CHAR(n) => It can store a fixed number of characters. 
VARCHAR(n) => It can store a variable number of characters. 
TEXT =>  It can store an unlimited number of characters. 

## Boolean datatype (The data type used to store Boolean values )

BOOLEAN => It can store boolean values like `true` or `false`. 

## Date datatypes (Data types used to store date and time values )
DATE => It can store only a date. 
TIME => It can store only time. 
TIMESTAMP => It can store both date and time together. 
INTERVAL => It can store the period in the form of seconds, minutes, hours, days, months, and years, etc. 

## Operators in SQL ?
In SQL, mainly, we have three different types of operators. 

1. Arithmetic operators => Set of operators we are going to use to perform mathematical operations in SQL 

+ Represents addition. 
- Represents subtraction. 
* Represents multiplication. 
/ Represents division. 
% Represents modulus. 

2. Comparison operators => Set of operators we are going to use to perform comparisons between different values 

= Represents equal to
!= Represents not equal to. 
> Represents greater than. 
< Represents less than. 
>= Represents greater than or equal to. 
<= Represents less than or equal to. 

3. Logical operators => Set of operators we are going to use to build logic by combining two or more conditions together 

AND => It will return true only if all conditions are true. 
OR => It will return true if at least one condition is true. 
NOT => Will return the opposite result. 
BETWEEN => It will filter the rows within the specific range. ( SELECT * FROM employee WHERE employeeId BETWEEN 10 AND 25 )
IN => It will filter the rows based on the list of values. (SELECT * FROM employee WHERE employeeId IN (1, 10, 23, 97). )
EXISTS => Filter the rows based on the result of the subquery (SELECT * FROM employee WHERE empId EXISTS (SELECT empId FROM PROMOTION_LIST)) 
LIKE => Filter the rows based on the pattern. Especially when we are going to use the `like` operator, we are going to use `percentile(%)(any)` and `_`(position) to filter the records. 
IS NULL => Filter the records having null values. 

## Constraints in SQL ?
Constraints are all about conditions that we are going to add on top of the database columns to avoid invalid data. 

NOT NULL => The column having a non-null constraint won't allow null values. 
UNIQUE => The column having a unique constraint won't allow duplicate values. 
PRIMARY KEY => The column having a primary key constraint won't allow duplicate values and also null values. Mainly, the purpose of a primary key is to maintain a unique reference to separate each and every row within the table. 
FOREIGN KEY => A foreign key constraint is a key that is going to maintain the relation between two different tables, mainly to ensure referential integrity.  
CHECK => The column having a check constraint is going to allow us to add our own conditions. 
DEFAULT => The column having a default constraint is going to add a default value every time when the user is not updating it. 

## Default functions in SQL ?
Default functions are all about a set of default methods provided by the SQL programming language to manipulate the data that we are going to store previously within the database tables. 

### Aggregate functions 
Aggregate functions are all about a set of functions designed to perform calculations on a set of rows and return a single result. 

COUNT() => It will return the total number of rows available in the table. 
SUM() => It will return the sum of all values available in the specific column. 
AVG() => It will return the average value based on total values available within the specific column. 
MIN() => It will return the minimum value available within the specific column. 
MAX() => It will return the maximum value available within the specific column. 

### Numerical functions 
Numerical functions are all about a set of functions that we are going to use to perform mathematical operations and manipulations on top of the numeric data. 

ABS() => It will return the absolute value or positive value of a number. => SELECT ABS(-123.99) => 123.99
CEIL() => It will return the nearest next integer value. => SELECT CEIL(123.99)  => 124
FLOOR() => It will return the nearest previous integer value. =>  SELECT FLOOR(123.99)  => 123
ROUND() => It will return the rounded value of a particular number based on the decimal point specified. => SELECT ROUND(125.995,2) =>126.00
SQRT() => It will return the square root of a specific number. => SQRT(4) => 2
POWER(x,n) => It will return the power of a specific number. => POWER(2,3) => 8

### String functions 
String functions in SQL are all about a set of default methods we are going to use to manipulate and transform the text or character data types. 

LENGTH() => It will return the total number of characters stored inside the string. 
SUBSTRING(COL_NAME START_INDEX END_INDEX) => It will extract part of the string based on the start and end indexes specified within the `substring` method. 
TRIM() => It will eliminate leading and trailing spaces from the string. 
CONCAT() => It will join two or more strings together and return a single string. 
UPPER() => It will return the uppercase version of each and every character inside the string. 
LOWER() => It will return the lowercase version of each and every character inside the string. 



### SAMPLE DB QUERIES

CREATE DATABASE sample_db;
DROP DATABASE sample_db;

--CREATE OPERATIONS

--Creating a new database within the DB server 
CREATE DATABASE sample_db;

--Creating a new table within the database 
--CREATE TABLE TB_NAME(column_name data_type constraint, column_name data_type constraint,...)
CREATE TABLE EMP_INFO (EMP_ID SERIAL PRIMARY KEY , EMP_NAME VARCHAR(30) NOT NULL, EMAIL VARCHAR(30) UNIQUE NOT NULL,EMP_AGE INTEGER CHECK(EMP_AGE>=18), EMP_SALARY INTEGER CHECK(EMP_SALARY>=10000) );


--Query to check the database table and its data 
SELECT * FROM EMP_INFO;

--Inserting valid data into existing database tables 
--INSERT INTO TB_NAME (COL1,COL2,...) VALUES (VAL1,VAL2,....)
INSERT INTO EMP_INFO (EMP_NAME,EMAIL,EMP_AGE,EMP_SALARY)
VALUES
('Bharath', 'Bharath@test.com' , 35, 200000),
('John', 'John@test.com', 37,300000),
('David', 'David@test.com',42, 500000)

--Insert invalid data into the database table. 
INSERT INTO EMP_INFO (EMP_NAME,EMAIL,EMP_AGE,EMP_SALARY)
VALUES
('Sarath', 'Sarath@test.com' , 45, 2000)

--UPDATE OPERATIONS

--Updating the database table name 
--ALTER TABLE OLD_TB_NAME RENAME TO NEW_TB_NAME
ALTER TABLE EMP_INFO RENAME TO NEW_EMP_INFO;

--Query to check the database table and its data 
SELECT * FROM NEW_EMP_INFO;

--Updating the database table column name 
--ALTER TABLE TB_NAME RENAME OLD_COL_NAME TO NEW_COL_NAME
ALTER TABLE NEW_EMP_INFO RENAME EMAIL TO EMP_EMAIL;


--Updating a new column to the existing database table 
--ALTER TABLE TB_NAME ADD COL_NAME DATA_TYPE
ALTER TABLE NEW_EMP_INFO ADD EMP_PROJ VARCHAR(30);

--Deleting a existing column from the existing database table 
--ALTER TABLE TB_NAME DROP COL_NAME 
ALTER TABLE NEW_EMP_INFO DROP EMP_PROJ;


--Updating the data added in the existing database tables 
--UPDATE TB_NAME SET COL_NAME=NEW_VALUE WHERE CONDITION;
UPDATE NEW_EMP_INFO SET EMP_AGE = 52 WHERE EMP_ID = 3; 


--DELETE OPERATIONS 

--Deleting a existing column from the existing database table 
--ALTER TABLE TB_NAME DROP COL_NAME 
ALTER TABLE NEW_EMP_INFO DROP EMP_PROJ;

--Deleting a specific record from the table 
--DELETE FROM TB_NAME WHERE CONDITION ;
DELETE FROM NEW_EMP_INFO WHERE EMP_ID = 3 ;

--Deleting all records from the table 
--DELETE FROM TB_NAME ;
--TRUNCATE TB_NAME ;
DELETE FROM NEW_EMP_INFO;

--Delete the entire database table. 
--DROP TABLE TB_NAME
DROP TABLE NEW_EMP_INFO;


--Delete the entire database. 
--DROP DATABASE DB_NAME
DROP DATABASE employee;

--READ OPERATIONS (SELECT QUERIES)

--Get all the records from the database table with all the columns. 
SELECT * FROM CATEGORY ; -- * represents all the columns , no where condition Means: without filtering any data, pull all the records. 

--Get all the records from the table with specific columns only. 
SELECT CATEGORY_ID , NAME FROM CATEGORY ;

--Get specific records from a table with specific columns only. 
--I want to get the records from category ID 1 to 10 with category ID and name columns only. 
SELECT CATEGORY_ID , NAME FROM CATEGORY WHERE CATEGORY_ID <=10;
SELECT CATEGORY_ID , NAME FROM CATEGORY WHERE CATEGORY_ID BETWEEN 1 AND 10;

--Get specific records from the table with a specific value. 
--Get all the records from the category table whose category name starts with A. 
SELECT CATEGORY_ID , NAME FROM CATEGORY WHERE NAME LIKE 'A%' ;

--Get all the records from the category table whose category name has the third letter as 'i' and the last letter as ''n'. 
SELECT CATEGORY_ID , NAME FROM CATEGORY WHERE NAME LIKE '__i%n' 

--Aggregate functions 

--Get all the records from the payment table. 
SELECT * FROM PAYMENT;

--Get the total number of transactions completed within the payment table. 
SELECT COUNT(*) FROM PAYMENT;

--Get the total amount collected till now out of all the transactions completed. 
SELECT SUM(AMOUNT) FROM PAYMENT;

--Get the average amount collected per DVD out of all the transactions completed till now. 
SELECT AVG(AMOUNT) FROM PAYMENT;

--Get the minimum amount collected per DVD. 
SELECT MIN(AMOUNT) FROM PAYMENT;

--Get the maximum amount collected per DVD. 
SELECT MAX(AMOUNT) FROM PAYMENT;

--String functions

--Get all the records from the film table. 
SELECT * FROM FILM ;

--Get all the movie names whose movie name has more than or equal to 20 characters. 
SELECT TITLE , LENGTH(TITLE) FROM FILM WHERE  LENGTH(TITLE) >= 20;

--Get all the movie names that start with either A or B, and print all those movie names in such a way that the movie name and the movie description should be printed together in the same column. 
--Ex: Bahubali -> Story of Great King 

SELECT CONCAT(TITLE , ' -> ', DESCRIPTION) AS MOVIE_DETAILS  FROM FILM WHERE TITLE LIKE 'A%'  OR TITLE LIKE 'B%' ;


--JOINS

--Joins are all about a set of techniques we are going to use to connect multiple tables together by using a common column available in different tables. 

-- Mainly, whenever we want to join the tables, there are multiple techniques we are going to use. 

-- INNER JOIN
-- FULL OUTER JOIN
-- LEFT JOIN
-- RIGHT JOIN
-- CROSS JOIN


--TABLE 1
CREATE TABLE EMPLOYEE_INFO(
EMP_ID SERIAL PRIMARY KEY,
EMP_NAME VARCHAR(20) NOT NULL,
EMAIL VARCHAR(30) NOT NULL UNIQUE,
EMP_AGE INT NOT NULL CHECK(EMP_AGE >=18),
EMP_BG VARCHAR(3) NOT NULL) ;

--INSERT DATA INTO TABLE 1
INSERT INTO EMPLOYEE_INFO (EMP_NAME, EMAIL, EMP_AGE, EMP_BG)
VALUES
('Suresh','Suresh@test.com',20,'O+'),
('Naresh','Naresh@test.com',30,'A-'),
('Mahesh','Mahesh@test.com',49,'A+'),
('Hireesh','Hireesh@test.com',52,'O-');

--TABLE 2
CREATE TABLE EMPLOYEE_JOB(
EMP_ID INT PRIMARY KEY,
EMP_ROLE VARCHAR(20) NOT NULL,
EMP_SALARY INT NOT NULL);

--INSER DATA INTO TABLE 2
INSERT INTO EMPLOYEE_JOB(EMP_ID,EMP_ROLE,EMP_SALARY)
VALUES
(5,'TESTER',50000),
(2,'DIRECTOR2',25000);

SELECT * FROM EMPLOYEE_INFO;
SELECT * FROM EMPLOYEE_JOB;


--INNER JOIN
SELECT * FROM EMPLOYEE_INFO JOIN EMPLOYEE_JOB ON EMPLOYEE_INFO.EMP_ID = EMPLOYEE_JOB.EMP_ID ;

--FULL OUTER JOIN
SELECT * FROM EMPLOYEE_INFO FULL OUTER JOIN EMPLOYEE_JOB ON EMPLOYEE_INFO.EMP_ID = EMPLOYEE_JOB.EMP_ID ;

--LEFT JOIN
SELECT * FROM EMPLOYEE_INFO LEFT JOIN EMPLOYEE_JOB ON EMPLOYEE_INFO.EMP_ID = EMPLOYEE_JOB.EMP_ID ;

--RIGHT JOIN
SELECT * FROM EMPLOYEE_INFO RIGHT JOIN EMPLOYEE_JOB ON EMPLOYEE_INFO.EMP_ID = EMPLOYEE_JOB.EMP_ID ;

--CROSS JOIN
SELECT * FROM EMPLOYEE_INFO CROSS JOIN EMPLOYEE_JOB ;

-- Get the top 10 horror movies that contain the word "devil" and are in English from the DVD shop. 
-- Arrange movies in ascending order, A to Z. 
-- Print the results to display movie name, movie category, movie language, and actor full name. 

SELECT FILM.TITLE AS MOVIE_NAME, LANGUAGE.NAME AS MOVIE_LANGUAGE, CATEGORY.NAME AS MOVIE_CATEGORY , CONCAT(ACTOR.FIRST_NAME , ' ', ACTOR.LAST_NAME) AS MOVIE_ACTOR FROM CATEGORY
JOIN
FILM_CATEGORY
ON
CATEGORY.CATEGORY_ID = FILM_CATEGORY.CATEGORY_ID
JOIN
FILM
ON
FILM_CATEGORY.FILM_ID = FILM.FILM_ID
JOIN
LANGUAGE
ON
FILM.LANGUAGE_ID = LANGUAGE.LANGUAGE_ID
JOIN
FILM_ACTOR
ON
FILM.FILM_ID = FILM_ACTOR.FILM_ID
JOIN
ACTOR
ON
FILM_ACTOR.ACTOR_ID = ACTOR.ACTOR_ID
WHERE 
CATEGORY.NAME = 'Horror'
AND
LANGUAGE.NAME = 'English'
AND
FILM.TITLE LIKE '%Devil%'

ORDER BY FILM.TITLE ASC --DESC for descending
LIMIT 10;