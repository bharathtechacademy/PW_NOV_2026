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