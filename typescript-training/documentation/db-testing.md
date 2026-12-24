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
