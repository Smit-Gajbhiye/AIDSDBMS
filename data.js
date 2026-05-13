const experiments = {
    exp1: {
        title: "Database Creation and Relationships",
        problemStatement: "Create a database with multiple tables (Student, Course, Instructor, Enrollment) with proper relationships. Insert 4 values in each table and demonstrate referential integrity.",
        objective: "Learn to create tables, define primary keys, foreign keys, and establish relationships between tables.",
        sql: `-- Create Student Table
CREATE TABLE Student (
    StudentID INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Email VARCHAR(100),
    DateOfBirth DATE,
    EnrollmentDate DATE
);

-- Create Course Table
CREATE TABLE Course (
    CourseID INT PRIMARY KEY AUTO_INCREMENT,
    CourseName VARCHAR(100) NOT NULL,
    CourseCode VARCHAR(20) UNIQUE,
    Credits INT,
    Department VARCHAR(50)
);

-- Create Instructor Table
CREATE TABLE Instructor (
    InstructorID INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Email VARCHAR(100),
    Department VARCHAR(50),
    HireDate DATE
);

-- Create Enrollment Table (Junction Table)
CREATE TABLE Enrollment (
    EnrollmentID INT PRIMARY KEY AUTO_INCREMENT,
    StudentID INT NOT NULL,
    CourseID INT NOT NULL,
    InstructorID INT NOT NULL,
    EnrollmentDate DATE,
    Grade CHAR(1),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID),
    FOREIGN KEY (InstructorID) REFERENCES Instructor(InstructorID),
    UNIQUE KEY unique_enrollment (StudentID, CourseID, InstructorID)
);

-- Insert Students
INSERT INTO Student (FirstName, LastName, Email, DateOfBirth, EnrollmentDate)
VALUES 
    ('Raj', 'Kumar', 'raj.kumar@email.com', '2002-05-15', '2023-08-01'),
    ('Priya', 'Singh', 'priya.singh@email.com', '2002-07-22', '2023-08-01'),
    ('Amit', 'Patel', 'amit.patel@email.com', '2003-01-10', '2023-08-01'),
    ('Neha', 'Sharma', 'neha.sharma@email.com', '2002-11-30', '2023-08-01');

-- Insert Courses
INSERT INTO Course (CourseName, CourseCode, Credits, Department)
VALUES 
    ('Database Management Systems', 'CS301', 4, 'Computer Science'),
    ('Web Development', 'CS302', 3, 'Computer Science'),
    ('Data Structures', 'CS201', 4, 'Computer Science'),
    ('Software Engineering', 'CS401', 4, 'Computer Science');

-- Insert Instructors
INSERT INTO Instructor (FirstName, LastName, Email, Department, HireDate)
VALUES 
    ('Dr. Ramesh', 'Kumar', 'dr.ramesh@edu.com', 'Computer Science', '2015-07-01'),
    ('Dr. Anjali', 'Verma', 'dr.anjali@edu.com', 'Computer Science', '2017-08-15'),
    ('Prof. Vikram', 'Singh', 'prof.vikram@edu.com', 'Computer Science', '2016-06-01'),
    ('Dr. Meera', 'Sharma', 'dr.meera@edu.com', 'Computer Science', '2018-09-01');

-- Insert Enrollments
INSERT INTO Enrollment (StudentID, CourseID, InstructorID, EnrollmentDate, Grade)
VALUES 
    (1, 1, 1, '2024-01-15', 'A'),
    (1, 2, 2, '2024-01-15', 'B'),
    (2, 1, 1, '2024-01-15', 'A'),
    (3, 3, 3, '2024-01-15', 'B'),
    (4, 4, 4, '2024-01-15', 'A'),
    (2, 2, 2, '2024-01-15', 'A');

-- Verify Data
SELECT * FROM Student;
SELECT * FROM Course;
SELECT * FROM Instructor;
SELECT * FROM Enrollment;`,
        viva: `<div class="viva-item">
            <strong>Q1: What is a Primary Key?</strong>
            <p>A Primary Key is a column or set of columns that uniquely identifies each row in a table. It ensures data integrity and uniqueness. In this example, StudentID in the Student table is the primary key.</p>
        </div>
        <div class="viva-item">
            <strong>Q2: What is a Foreign Key?</strong>
            <p>A Foreign Key is a column that references the primary key of another table, establishing a relationship between tables. It ensures referential integrity - you cannot insert invalid references.</p>
        </div>
        <div class="viva-item">
            <strong>Q3: Why do we need Enrollment as a separate table?</strong>
            <p>Enrollment is a junction table (many-to-many relationship). Since a student can take multiple courses and multiple instructors teach the same course, we need an intermediate table to represent this relationship properly.</p>
        </div>
        <div class="viva-item">
            <strong>Q4: What happens if you try to delete a student who has enrollments?</strong>
            <p>If referential integrity is enforced (FOREIGN KEY constraint), the delete operation will fail. You must delete enrollments first, or use CASCADE DELETE.</p>
        </div>
        <div class="viva-item">
            <strong>Q5: What is the difference between PRIMARY KEY and UNIQUE KEY?</strong>
            <p>PRIMARY KEY is unique and cannot be NULL, while UNIQUE KEY allows one NULL value and can have multiple NULL entries (NULL != NULL). PRIMARY KEY automatically creates an index.</p>
        </div>`
    },

    exp2: {
        title: "Views and Indexing",
        problemStatement: "Create views for common queries. Update and delete data through views. Create indexes on frequently searched columns for performance optimization.",
        objective: "Understand how to create database views for simplified querying and improve database performance using indexes.",
        sql: `-- Creating Views
-- View 1: Student Enrollment Summary
CREATE VIEW StudentEnrollmentView AS
SELECT 
    s.StudentID,
    s.FirstName,
    s.LastName,
    COUNT(e.EnrollmentID) As 'Number_of_Courses',
    GROUP_CONCAT(c.CourseName) As 'Enrolled_Courses'
FROM Student s
LEFT JOIN Enrollment e ON s.StudentID = e.StudentID
LEFT JOIN Course c ON e.CourseID = c.CourseID
GROUP BY s.StudentID, s.FirstName, s.LastName;

-- View 2: Course Statistics
CREATE VIEW CourseStatisticsView AS
SELECT 
    c.CourseID,
    c.CourseName,
    c.CourseCode,
    COUNT(e.StudentID) As 'Total_Students',
    ROUND(AVG(CASE WHEN e.Grade='A' THEN 4 WHEN e.Grade='B' THEN 3 WHEN e.Grade='C' THEN 2 ELSE 1 END), 2) As 'Average_GPA'
FROM Course c
LEFT JOIN Enrollment e ON c.CourseID = e.CourseID
GROUP BY c.CourseID, c.CourseName, c.CourseCode;

-- View 3: Instructor Workload
CREATE VIEW InstructorWorkloadView AS
SELECT 
    i.InstructorID,
    i.FirstName,
    i.LastName,
    i.Department,
    COUNT(DISTINCT e.CourseID) As 'Courses_Teaching',
    COUNT(DISTINCT e.StudentID) As 'Total_Students'
FROM Instructor i
LEFT JOIN Enrollment e ON i.InstructorID = e.InstructorID
GROUP BY i.InstructorID, i.FirstName, i.LastName, i.Department;

-- Query Views
SELECT * FROM StudentEnrollmentView;
SELECT * FROM CourseStatisticsView;
SELECT * FROM InstructorWorkloadView;

-- Update through View (if it's updatable)
UPDATE StudentEnrollmentView 
SET FirstName = 'Rajesh' 
WHERE StudentID = 1;

-- Creating Indexes for Performance
-- Index on frequently searched columns
CREATE INDEX idx_student_email ON Student(Email);
CREATE INDEX idx_student_lastname ON Student(LastName);
CREATE INDEX idx_course_code ON Course(CourseCode);
CREATE INDEX idx_instructor_department ON Instructor(Department);

-- Composite Index for better JOIN performance
CREATE INDEX idx_enrollment_student_course ON Enrollment(StudentID, CourseID);

-- Index on foreign keys
CREATE INDEX idx_enrollment_studentid ON Enrollment(StudentID);
CREATE INDEX idx_enrollment_courseid ON Enrollment(CourseID);
CREATE INDEX idx_enrollment_instructorid ON Enrollment(InstructorID);

-- View existing indexes
SHOW INDEXES FROM Student;
SHOW INDEXES FROM Course;
SHOW INDEXES FROM Enrollment;

-- Drop indexes if needed
-- DROP INDEX idx_student_email ON Student;`,
        viva: `<div class="viva-item">
            <strong>Q1: What is a Database View?</strong>
            <p>A view is a virtual table based on the result-set of a SQL query. It doesn't store data but provides a simplified interface to complex queries. Views are read-only unless created as updatable views.</p>
        </div>
        <div class="viva-item">
            <strong>Q2: What are the advantages of using Views?</strong>
            <p>Views simplify complex queries, provide security by showing only specific columns, enforce business logic, improve maintainability, and reduce query repetition across the application.</p>
        </div>
        <div class="viva-item">
            <strong>Q3: What is indexing and why is it important?</strong>
            <p>Indexing creates a data structure (usually a B-tree) that allows the database to find data quickly without scanning the entire table. It significantly improves SELECT and WHERE query performance but slows down INSERT/UPDATE/DELETE.</p>
        </div>
        <div class="viva-item">
            <strong>Q4: What is a composite index?</strong>
            <p>A composite index is an index on multiple columns. It's beneficial for queries that search on multiple columns together. The order of columns matters.</p>
        </div>
        <div class="viva-item">
            <strong>Q5: When should you NOT use indexes?</strong>
            <p>Don't use indexes on small tables, columns with low cardinality (few unique values), or columns that are frequently updated. Too many indexes slow down write operations.</p>
        </div>`
    },

    exp3: {
        title: "SQL Queries with Filters and Sorting",
        problemStatement: "Write SQL queries using WHERE clause for filtering, ORDER BY for sorting, GROUP BY for aggregation, and nested subqueries for complex filtering.",
        objective: "Master filtering, sorting, grouping, and subqueries to retrieve and analyze data efficiently.",
        sql: `-- 1. WHERE Clause - Filtering Data
-- Find all students enrolled after 2023-08-15
SELECT * FROM Student WHERE EnrollmentDate > '2023-08-01';

-- Find courses with more than 3 credits
SELECT * FROM Course WHERE Credits > 3;

-- Find instructors in Computer Science department
SELECT * FROM Instructor WHERE Department = 'Computer Science';

-- Multiple conditions using AND, OR
SELECT * FROM Student WHERE EnrollmentDate > '2023-08-01' AND FirstName LIKE 'R%';
SELECT * FROM Course WHERE Credits = 3 OR Department = 'Computer Science';

-- 2. ORDER BY - Sorting Data
-- Sort students by last name (ascending)
SELECT FirstName, LastName, Email FROM Student ORDER BY LastName ASC;

-- Sort courses by credits (descending)
SELECT CourseName, Credits FROM Course ORDER BY Credits DESC;

-- Sort students by enrollment date, then by last name
SELECT FirstName, LastName, EnrollmentDate FROM Student 
ORDER BY EnrollmentDate DESC, LastName ASC;

-- 3. GROUP BY - Aggregation
-- Count enrollments per student
SELECT 
    s.StudentID,
    s.FirstName,
    s.LastName,
    COUNT(e.EnrollmentID) As TotalEnrollments
FROM Student s
LEFT JOIN Enrollment e ON s.StudentID = e.StudentID
GROUP BY s.StudentID, s.FirstName, s.LastName
ORDER BY TotalEnrollments DESC;

-- Find departments with most instructors
SELECT 
    Department,
    COUNT(InstructorID) As InstructorCount
FROM Instructor
GROUP BY Department
ORDER BY InstructorCount DESC;

-- Average credits per department
SELECT 
    Department,
    AVG(Credits) As AvgCredits,
    COUNT(CourseID) As CourseCount
FROM Course
GROUP BY Department
ORDER BY AvgCredits DESC;

-- 4. HAVING - Filter groups
-- Students with more than 1 enrollment
SELECT 
    s.StudentID,
    s.FirstName,
    s.LastName,
    COUNT(e.EnrollmentID) As EnrollmentCount
FROM Student s
LEFT JOIN Enrollment e ON s.StudentID = e.StudentID
GROUP BY s.StudentID, s.FirstName, s.LastName
HAVING COUNT(e.EnrollmentID) > 1
ORDER BY EnrollmentCount DESC;

-- 5. Nested Subqueries
-- Find students who scored grade 'A'
SELECT * FROM Student 
WHERE StudentID IN (
    SELECT DISTINCT StudentID FROM Enrollment WHERE Grade = 'A'
);

-- Find courses taught by Dr. Ramesh Kumar (InstructorID = 1)
SELECT * FROM Course 
WHERE CourseID IN (
    SELECT DISTINCT CourseID FROM Enrollment WHERE InstructorID = 1
);

-- Find students enrolled in courses with more than 3 credits
SELECT DISTINCT s.* FROM Student s
WHERE s.StudentID IN (
    SELECT DISTINCT e.StudentID FROM Enrollment e
    WHERE e.CourseID IN (SELECT CourseID FROM Course WHERE Credits > 3)
);

-- Find the instructor teaching the most students
SELECT * FROM Instructor
WHERE InstructorID = (
    SELECT InstructorID FROM Enrollment
    GROUP BY InstructorID
    ORDER BY COUNT(DISTINCT StudentID) DESC
    LIMIT 1
);

-- Complex subquery with comparison
SELECT 
    FirstName,
    LastName,
    Email
FROM Student
WHERE StudentID IN (
    SELECT StudentID FROM Enrollment 
    WHERE Grade = (SELECT MAX(Grade) FROM Enrollment)
)
ORDER BY LastName;`,
        viva: `<div class="viva-item">
            <strong>Q1: What is the difference between WHERE and HAVING?</strong>
            <p>WHERE filters rows BEFORE grouping, while HAVING filters groups AFTER aggregation. WHERE cannot use aggregate functions, but HAVING can.</p>
        </div>
        <div class="viva-item">
            <strong>Q2: Explain ORDER BY and its clauses.</strong>
            <p>ORDER BY sorts the result set by one or more columns. ASC (ascending) is default, DESC sorts descending. You can order by multiple columns with different directions.</p>
        </div>
        <div class="viva-item">
            <strong>Q3: What is a correlated subquery?</strong>
            <p>A subquery that references columns from the outer query. It's executed once for each row processed by the outer query, making it slower than JOINs.</p>
        </div>
        <div class="viva-item">
            <strong>Q4: When should you use subqueries vs JOINs?</strong>
            <p>JOINs are generally faster for most cases. Use subqueries when you need to retrieve specific columns from complex intermediate results or use aggregate functions.</p>
        </div>
        <div class="viva-item">
            <strong>Q5: What aggregate functions are commonly used?</strong>
            <p>COUNT(), SUM(), AVG(), MAX(), MIN(), GROUP_CONCAT(). These can be used with GROUP BY to aggregate data.</p>
        </div>`
    },

    exp4: {
        title: "Multi Table Joins",
        problemStatement: "Demonstrate different types of JOINs: INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN to combine data from multiple tables.",
        objective: "Understand how to combine data from multiple tables using different join types for comprehensive queries.",
        sql: `-- 1. INNER JOIN - Returns only matching records
SELECT 
    e.EnrollmentID,
    s.FirstName,
    s.LastName,
    c.CourseName,
    i.FirstName As InstructorFirstName,
    i.LastName As InstructorLastName,
    e.Grade
FROM Enrollment e
INNER JOIN Student s ON e.StudentID = s.StudentID
INNER JOIN Course c ON e.CourseID = c.CourseID
INNER JOIN Instructor i ON e.InstructorID = i.InstructorID
ORDER BY s.LastName;

-- 2. LEFT JOIN - All rows from left table + matching from right
-- Show all students with their course enrollments (even if not enrolled)
SELECT 
    s.StudentID,
    s.FirstName,
    s.LastName,
    c.CourseName,
    e.Grade
FROM Student s
LEFT JOIN Enrollment e ON s.StudentID = e.StudentID
LEFT JOIN Course c ON e.CourseID = c.CourseID
ORDER BY s.StudentID;

-- Show all students and count their enrollments
SELECT 
    s.FirstName,
    s.LastName,
    COUNT(e.EnrollmentID) As TotalCourses
FROM Student s
LEFT JOIN Enrollment e ON s.StudentID = e.StudentID
GROUP BY s.StudentID, s.FirstName, s.LastName;

-- 3. RIGHT JOIN - All rows from right table + matching from left
-- Show all courses with enrollments (even if no students enrolled)
SELECT 
    c.CourseID,
    c.CourseName,
    c.CourseCode,
    s.FirstName,
    s.LastName,
    e.Grade
FROM Enrollment e
RIGHT JOIN Course c ON e.CourseID = c.CourseID
LEFT JOIN Student s ON e.StudentID = s.StudentID
ORDER BY c.CourseID;

-- Count enrollments per course
SELECT 
    c.CourseName,
    c.Credits,
    COUNT(e.EnrollmentID) As StudentCount
FROM Course c
LEFT JOIN Enrollment e ON c.CourseID = e.CourseID
GROUP BY c.CourseID, c.CourseName, c.Credits
ORDER BY StudentCount DESC;

-- 4. FULL OUTER JOIN - All rows from both tables
-- Note: MySQL doesn't support FULL OUTER JOIN directly, use UNION instead
SELECT 
    s.StudentID,
    s.FirstName,
    c.CourseID,
    c.CourseName
FROM Student s
LEFT JOIN Enrollment e ON s.StudentID = e.StudentID
LEFT JOIN Course c ON e.CourseID = c.CourseID
UNION
SELECT 
    s.StudentID,
    s.FirstName,
    c.CourseID,
    c.CourseName
FROM Course c
LEFT JOIN Enrollment e ON c.CourseID = e.CourseID
LEFT JOIN Student s ON e.StudentID = s.StudentID
ORDER BY StudentID, CourseID;

-- 5. Complex JOIN with Multiple Conditions
-- Find all course-wise student performance summary
SELECT 
    c.CourseName,
    i.FirstName As InstructorName,
    COUNT(DISTINCT e.StudentID) As TotalStudents,
    ROUND(AVG(CASE 
        WHEN e.Grade='A' THEN 4 
        WHEN e.Grade='B' THEN 3 
        WHEN e.Grade='C' THEN 2 
        WHEN e.Grade='D' THEN 1 
        ELSE 0 
    END), 2) As AverageGPA
FROM Course c
LEFT JOIN Enrollment e ON c.CourseID = e.CourseID
LEFT JOIN Instructor i ON e.InstructorID = i.InstructorID
GROUP BY c.CourseID, c.CourseName, i.FirstName
ORDER BY AverageGPA DESC;

-- 6. Self JOIN - Join table with itself
-- Find students with the same last name
SELECT 
    s1.FirstName As Student1_FirstName,
    s2.FirstName As Student2_FirstName,
    s1.LastName
FROM Student s1
INNER JOIN Student s2 ON s1.LastName = s2.LastName AND s1.StudentID < s2.StudentID;

-- 7. Cross JOIN - Cartesian product (all combinations)
SELECT 
    s.FirstName,
    c.CourseName,
    ROW_NUMBER() OVER (PARTITION BY c.CourseID ORDER BY s.StudentID) As PotentialSequence
FROM Student s
CROSS JOIN Course c
LIMIT 10;`,
        viva: `<div class="viva-item">
            <strong>Q1: What is the difference between INNER JOIN and LEFT JOIN?</strong>
            <p>INNER JOIN returns only rows that have matches in both tables. LEFT JOIN returns all rows from the left table and matching rows from the right table, filling with NULL where no match exists.</p>
        </div>
        <div class="viva-item">
            <strong>Q2: How do you perform a FULL OUTER JOIN in MySQL?</strong>
            <p>MySQL doesn't support FULL OUTER JOIN directly. Use UNION of LEFT JOIN and RIGHT JOIN without the INNER overlap to simulate it.</p>
        </div>
        <div class="viva-item">
            <strong>Q3: What is a Self JOIN and when is it used?</strong>
            <p>A Self JOIN joins a table with itself. It's used to find relationships within the same table, like employees managing other employees or students with the same department.</p>
        </div>
        <div class="viva-item">
            <strong>Q4: What is the order of JOIN execution?</strong>
            <p>JOINs are processed left to right. Always ensure the join condition is precise to avoid cartesian products and performance issues.</p>
        </div>
        <div class="viva-item">
            <strong>Q5: How do you optimize JOIN queries?</strong>
            <p>Use indexes on join columns, be specific in WHERE clauses, avoid unnecessary joins, use appropriate join type, and analyze execution plans with EXPLAIN.</p>
        </div>`
    },

    exp5: {
        title: "PL/SQL Procedures and Functions",
        problemStatement: "Create stored procedures to add sales records and functions to calculate total sales. Demonstrate parameter passing and return values.",
        objective: "Learn to write reusable PL/SQL code using procedures and functions for business logic encapsulation.",
        sql: `-- Create Sales Table
CREATE TABLE Sales (
    SalesID INT PRIMARY KEY AUTO_INCREMENT,
    StudentID INT,
    Amount DECIMAL(10, 2),
    SalesDate DATE,
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
);

-- Insert sample sales data
INSERT INTO Sales (StudentID, Amount, SalesDate) VALUES 
(1, 5000, '2024-01-10'),
(2, 7500, '2024-01-12'),
(1, 3000, '2024-01-15'),
(3, 6000, '2024-01-20'),
(4, 4500, '2024-02-05');

-- 1. CREATE PROCEDURE - Add Sales
DELIMITER //

CREATE PROCEDURE AddSale(
    IN p_StudentID INT,
    IN p_Amount DECIMAL(10, 2),
    IN p_SalesDate DATE,
    OUT p_SalesID INT
)
BEGIN
    DECLARE EXIT HANDLER FOR 1452
    BEGIN
        SELECT 'Error: Invalid StudentID' AS Message;
    END;
    
    INSERT INTO Sales (StudentID, Amount, SalesDate)
    VALUES (p_StudentID, p_Amount, p_SalesDate);
    
    SET p_SalesID = LAST_INSERT_ID();
    
    SELECT CONCAT('Sale added successfully. SalesID: ', p_SalesID) AS Message;
END //

DELIMITER ;

-- 2. CREATE FUNCTION - Calculate Total Sales
DELIMITER //

CREATE FUNCTION CalculateTotalSales(
    p_StudentID INT
) RETURNS DECIMAL(10, 2)
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE total DECIMAL(10, 2);
    
    SELECT SUM(Amount) INTO total
    FROM Sales
    WHERE StudentID = p_StudentID;
    
    IF total IS NULL THEN
        SET total = 0;
    END IF;
    
    RETURN total;
END //

DELIMITER ;

-- 3. CREATE FUNCTION - Get Student's Average Sale Amount
DELIMITER //

CREATE FUNCTION GetAverageSaleAmount(
    p_StudentID INT
) RETURNS DECIMAL(10, 2)
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE avg_amount DECIMAL(10, 2);
    DECLARE sale_count INT;
    
    SELECT COUNT(*) INTO sale_count FROM Sales WHERE StudentID = p_StudentID;
    
    IF sale_count = 0 THEN
        RETURN 0;
    END IF;
    
    SELECT AVG(Amount) INTO avg_amount
    FROM Sales
    WHERE StudentID = p_StudentID;
    
    RETURN COALESCE(avg_amount, 0);
END //

DELIMITER ;

-- Call Procedure: Add a new sale
SET @newSalesID = 0;
CALL AddSale(2, 8000, '2024-02-10', @newSalesID);

-- Call Function: Calculate total sales for student 1
SELECT CalculateTotalSales(1) As TotalSales;
SELECT CalculateTotalSales(2) As TotalSales;

-- Use Function in Query
SELECT 
    s.StudentID,
    s.FirstName,
    s.LastName,
    CalculateTotalSales(s.StudentID) As TotalSales,
    GetAverageSaleAmount(s.StudentID) As AverageSale
FROM Student s;

-- 4. CREATE PROCEDURE - Get Student Ranking by Total Sales
DELIMITER //

CREATE PROCEDURE GetSalesRanking()
BEGIN
    SELECT 
        ROW_NUMBER() OVER (ORDER BY CalculateTotalSales(StudentID) DESC) As Rank,
        s.FirstName,
        s.LastName,
        CalculateTotalSales(s.StudentID) As TotalSales,
        COUNT(sl.SalesID) As NumberOfSales
    FROM Student s
    LEFT JOIN Sales sl ON s.StudentID = sl.StudentID
    GROUP BY s.StudentID, s.FirstName, s.LastName
    ORDER BY TotalSales DESC;
END //

DELIMITER ;

-- Execute Ranking Procedure
CALL GetSalesRanking();

-- Show all procedures and functions
SHOW PROCEDURE STATUS;
SHOW FUNCTION STATUS;`,
        viva: `<div class="viva-item">
            <strong>Q1: What is the difference between a Procedure and a Function?</strong>
            <p>Procedures can have multiple output parameters and don't return a value directly. Functions return a single value and can be used in queries. Procedures use CALL, functions use SELECT.</p>
        </div>
        <div class="viva-item">
            <strong>Q2: What are IN, OUT, and INOUT parameters?</strong>
            <p>IN parameters pass values to the procedure, OUT parameters return values from the procedure, and INOUT parameters serve both purposes.</p>
        </div>
        <div class="viva-item">
            <strong>Q3: What are the advantages of using stored procedures?</strong>
            <p>Stored procedures improve security by controlling database access, enhance performance through server-side execution, provide code reusability, and allow centralized business logic.</p>
        </div>
        <div class="viva-item">
            <strong>Q4: What is DETERMINISTIC in a function?</strong>
            <p>DETERMINISTIC means the function always returns the same result for the same input. This helps the database optimizer decide if it can cache results or execute the function multiple times.</p>
        </div>
        <div class="viva-item">
            <strong>Q5: How do you handle errors in procedures?</strong>
            <p>Use EXIT HANDLER to catch errors and handle them gracefully. You can declare specific error codes and execute custom logic when they occur.</p>
        </div>`
    },

    exp6: {
        title: "Triggers and Cursors",
        problemStatement: "Create an audit trigger to track employee changes and use cursors to increment salary for all employees in a specific department.",
        objective: "Master triggers for automatic data validation and tracking, and use cursors for row-by-row processing.",
        sql: `-- Create Employee and Audit Tables
CREATE TABLE Employee (
    EmployeeID INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Department VARCHAR(50),
    Salary DECIMAL(10, 2),
    HireDate DATE
);

CREATE TABLE EmployeeAudit (
    AuditID INT PRIMARY KEY AUTO_INCREMENT,
    EmployeeID INT,
    Action VARCHAR(10),
    OldSalary DECIMAL(10, 2),
    NewSalary DECIMAL(10, 2),
    ChangeDate TIMESTAMP,
    ChangedBy VARCHAR(50)
);

-- Insert sample data
INSERT INTO Employee (FirstName, LastName, Department, Salary, HireDate)
VALUES 
('Arun', 'Reddy', 'IT', 50000, '2020-01-15'),
('Deepa', 'Sharma', 'IT', 55000, '2019-06-01'),
('Vikram', 'Singh', 'HR', 45000, '2021-03-20'),
('Meera', 'Patel', 'HR', 48000, '2020-11-10');

-- TRIGGER 1: Audit Employee Updates
DELIMITER //

CREATE TRIGGER EmployeeUpdateAudit
AFTER UPDATE ON Employee
FOR EACH ROW
BEGIN
    IF OLD.Salary != NEW.Salary THEN
        INSERT INTO EmployeeAudit (EmployeeID, Action, OldSalary, NewSalary, ChangeDate, ChangedBy)
        VALUES (NEW.EmployeeID, 'UPDATE', OLD.Salary, NEW.Salary, NOW(), USER());
    END IF;
END //

DELIMITER ;

-- TRIGGER 2: Prevent Negative Salary
DELIMITER //

CREATE TRIGGER PreventNegativeSalary
BEFORE UPDATE ON Employee
FOR EACH ROW
BEGIN
    IF NEW.Salary < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Error: Salary cannot be negative!';
    END IF;
    
    IF NEW.Salary < OLD.Salary * 0.5 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Error: Salary reduction cannot exceed 50%!';
    END IF;
END //

DELIMITER ;

-- TRIGGER 3: Audit Employee Deletion
DELIMITER //

CREATE TRIGGER EmployeeDeletionAudit
BEFORE DELETE ON Employee
FOR EACH ROW
BEGIN
    INSERT INTO EmployeeAudit (EmployeeID, Action, OldSalary, NewSalary, ChangeDate, ChangedBy)
    VALUES (OLD.EmployeeID, 'DELETE', OLD.Salary, NULL, NOW(), USER());
END //

DELIMITER ;

-- Test Update Trigger
UPDATE Employee SET Salary = 52000 WHERE EmployeeID = 1;

-- View Audit Logs
SELECT * FROM EmployeeAudit;

-- CURSOR: Increment Salary by Department
DELIMITER //

CREATE PROCEDURE IncrementSalaryByDepartment(
    IN p_Department VARCHAR(50),
    IN p_PercentageIncrease DECIMAL(5, 2),
    OUT p_UpdatedCount INT
)
BEGIN
    DECLARE v_EmployeeID INT;
    DECLARE v_CurrentSalary DECIMAL(10, 2);
    DECLARE v_NewSalary DECIMAL(10, 2);
    DECLARE v_done INT DEFAULT FALSE;
    DECLARE v_updated INT DEFAULT 0;
    
    -- Declare cursor
    DECLARE emp_cursor CURSOR FOR 
        SELECT EmployeeID, Salary FROM Employee 
        WHERE Department = p_Department;
    
    -- Declare handler for cursor end
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_done = TRUE;
    
    -- Open cursor
    OPEN emp_cursor;
    
    -- Loop through cursor
    emp_loop: LOOP
        FETCH emp_cursor INTO v_EmployeeID, v_CurrentSalary;
        
        IF v_done THEN
            LEAVE emp_loop;
        END IF;
        
        -- Calculate new salary
        SET v_NewSalary = v_CurrentSalary * (1 + p_PercentageIncrease / 100);
        
        -- Update employee salary
        UPDATE Employee 
        SET Salary = v_NewSalary 
        WHERE EmployeeID = v_EmployeeID;
        
        -- Increment counter
        SET v_updated = v_updated + 1;
        
    END LOOP emp_loop;
    
    -- Close cursor
    CLOSE emp_cursor;
    
    -- Set output parameter
    SET p_UpdatedCount = v_updated;
    
END //

DELIMITER ;

-- Call Cursor Procedure: Increase IT department salary by 10%
SET @count = 0;
CALL IncrementSalaryByDepartment('IT', 10, @count);
SELECT CONCAT('Updated ', @count, ' employees') AS Result;

-- Verify the updates
SELECT * FROM Employee;
SELECT * FROM EmployeeAudit;

-- CURSOR: Generate Salary Report
DELIMITER //

CREATE PROCEDURE GenerateSalaryReport(
    IN p_Department VARCHAR(50)
)
BEGIN
    DECLARE v_EmployeeID INT;
    DECLARE v_FirstName VARCHAR(50);
    DECLARE v_LastName VARCHAR(50);
    DECLARE v_Salary DECIMAL(10, 2);
    DECLARE v_done INT DEFAULT FALSE;
    
    DECLARE emp_cursor CURSOR FOR 
        SELECT EmployeeID, FirstName, LastName, Salary FROM Employee 
        WHERE Department = p_Department
        ORDER BY Salary DESC;
    
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_done = TRUE;
    
    SELECT CONCAT('=== Salary Report for ', p_Department, ' Department ===');
    
    OPEN emp_cursor;
    
    salary_loop: LOOP
        FETCH emp_cursor INTO v_EmployeeID, v_FirstName, v_LastName, v_Salary;
        
        IF v_done THEN
            LEAVE salary_loop;
        END IF;
        
        SELECT CONCAT(v_FirstName, ' ', v_LastName, ' - $', v_Salary);
        
    END LOOP salary_loop;
    
    CLOSE emp_cursor;
    
END //

DELIMITER ;

-- Execute the report
CALL GenerateSalaryReport('IT');`,
        viva: `<div class="viva-item">
            <strong>Q1: What is a Database Trigger?</strong>
            <p>A trigger is a special PL/SQL block that automatically executes (or "fires") in response to specific events (INSERT, UPDATE, DELETE) on a particular table. It enforces business rules at the database level.</p>
        </div>
        <div class="viva-item">
            <strong>Q2: What is the difference between BEFORE and AFTER triggers?</strong>
            <p>BEFORE triggers execute before the triggering statement. You can modify values using them. AFTER triggers execute after the changes are applied. They're commonly used for auditing.</p>
        </div>
        <div class="viva-item">
            <strong>Q3: What are the types of triggers?</strong>
            <p>Row-level triggers fire once for each affected row. Statement-level triggers fire once for the entire statement. FOR EACH ROW indicates row-level.</p>
        </div>
        <div class="viva-item">
            <strong>Q4: What is a Cursor?</strong>
            <p>A cursor is a pointer that holds a SELECT result set. It allows row-by-row processing of query results, commonly used in loops within procedures.</p>
        </div>
        <div class="viva-item">
            <strong>Q5: What are the steps to use a Cursor?</strong>
            <p>1) DECLARE the cursor with a SELECT query, 2) OPEN it, 3) FETCH rows in a loop, 4) Handle NOT FOUND condition, 5) CLOSE the cursor.</p>
        </div>`
    },

    exp7: {
        title: "MongoDB CRUD Operations",
        problemStatement: "Perform basic Create, Read, Update, Delete operations on MongoDB collections. Insert documents, query with filters, update specific fields, and delete records.",
        objective: "Understand MongoDB CRUD operations and document-oriented data storage.",
        mongo: `// Connection to MongoDB
// Use db.collection() for operations

// 1. CREATE - Insert Operations
// Single document insert
db.students.insertOne({
  _id: ObjectId(),
  firstName: "Rajesh",
  lastName: "Kumar",
  email: "rajesh@email.com",
  age: 20,
  enrollmentDate: new Date("2023-08-01"),
  gpa: 3.8,
  courses: ["DBMS", "Web Development"]
});

// Insert multiple documents
db.students.insertMany([
  {
    firstName: "Priya",
    lastName: "Singh",
    email: "priya@email.com",
    age: 21,
    enrollmentDate: new Date("2023-08-01"),
    gpa: 3.9,
    courses: ["DBMS", "Data Structures", "Algorithms"]
  },
  {
    firstName: "Amit",
    lastName: "Patel",
    email: "amit@email.com",
    age: 20,
    enrollmentDate: new Date("2023-08-01"),
    gpa: 3.5,
    courses: ["Web Development"]
  },
  {
    firstName: "Neha",
    lastName: "Sharma",
    email: "neha@email.com",
    age: 22,
    enrollmentDate: new Date("2023-08-01"),
    gpa: 3.7,
    courses: ["DBMS", "Algorithms"]
  }
]);

// 2. READ - Query Operations
// Find all documents
db.students.find();

// Find with filter
db.students.find({ firstName: "Rajesh" });

// Find with multiple conditions
db.students.find({ 
  gpa: { $gte: 3.7 },
  age: { $lt: 22 }
});

// Find with array filter
db.students.find({ 
  courses: "DBMS"
});

// Find with projection (select specific fields)
db.students.find(
  { courses: "DBMS" },
  { firstName: 1, lastName: 1, gpa: 1, _id: 0 }
);

// Find one document
db.students.findOne({ email: "rajesh@email.com" });

// Count documents
db.students.countDocuments({ courses: "DBMS" });

// 3. UPDATE - Modification Operations
// Update single document
db.students.updateOne(
  { firstName: "Rajesh" },
  { $set: { gpa: 3.9, age: 21 } }
);

// Update multiple documents
db.students.updateMany(
  { courses: "DBMS" },
  { $set: { status: "Active" } }
);

// Add element to array
db.students.updateOne(
  { firstName: "Rajesh" },
  { $push: { courses: "Software Engineering" } }
);

// Remove element from array
db.students.updateOne(
  { firstName: "Rajesh" },
  { $pull: { courses: "Web Development" } }
);

// Increment value
db.students.updateOne(
  { firstName: "Rajesh" },
  { $inc: { age: 1 } }
);

// 4. DELETE - Removal Operations
// Delete single document
db.students.deleteOne({ firstName: "Amit" });

// Delete multiple documents
db.students.deleteMany({ gpa: { $lt: 3.5 } });

// Find and modify (update and return)
db.students.findOneAndUpdate(
  { firstName: "Priya" },
  { $set: { status: "Graduated" } },
  { returnNewDocument: true }
);

// 5. Advanced CRUD with Validation
// Insert with validation
db.students.insertOne({
  firstName: "Kumar",
  lastName: "Verma",
  email: "kumar@email.com",
  age: 20,
  enrollmentDate: new Date(),
  gpa: 3.6,
  courses: []
});

// Bulk operations
const session = db.getMongo().startSession();
session.startTransaction();

try {
  db.students.updateOne(
    { firstName: "Kumar" },
    { $set: { gpa: 3.8 } }
  );
  session.commitTransaction();
} catch (e) {
  session.abortTransaction();
  print("Error: " + e);
}

// View all students
db.students.find().pretty();

// View statistics
db.students.stats();`,
        viva: `<div class="viva-item">
            <strong>Q1: What is the main difference between SQL and MongoDB?</strong>
            <p>SQL uses relational tables with fixed schemas. MongoDB uses flexible document-oriented storage with dynamic schemas. MongoDB is better for unstructured data while SQL is for structured data.</p>
        </div>
        <div class="viva-item">
            <strong>Q2: What is a MongoDB Collection?</strong>
            <p>A collection is equivalent to a table in SQL. It stores BSON documents (similar to JSON). Collections don't enforce a schema, allowing flexible document structures.</p>
        </div>
        <div class="viva-item">
            <strong>Q3: Explain the difference between insertOne and insertMany.</strong>
            <p>insertOne inserts a single document, insertMany inserts multiple documents at once. insertMany is more efficient for bulk operations.</p>
        </div>
        <div class="viva-item">
            <strong>Q4: What are update operators like \$set, \$push, and \$inc?</strong>
            <p>\$set updates field values, \$push adds elements to arrays, \$inc increments numeric values, \$pull removes array elements. These are used with update operations.</p>
        </div>
        <div class="viva-item">
            <strong>Q5: How does MongoDB handle relationships?</strong>
            <p>MongoDB uses embedding (nested documents) or referencing (storing IDs). Embedding is preferred for one-to-few relationships, referencing for many-to-many or large datasets.</p>
        </div>`
    },

    exp8: {
        title: "MongoDB Aggregation and Indexing",
        problemStatement: "Use aggregation pipeline to perform complex data analysis, calculate statistics, and create indexes for query optimization.",
        objective: "Master MongoDB aggregation framework for analytics and indexing strategies for performance.",
        mongo: `// 1. AGGREGATION PIPELINE
// Stage 1: $match - Filter documents
db.students.aggregate([
  { $match: { gpa: { $gte: 3.7 } } },
  { $project: { firstName: 1, lastName: 1, gpa: 1 } }
]);

// Stage 2: $group - Aggregate data
// Calculate average GPA
db.students.aggregate([
  {
    $group: {
      _id: null,
      averageGPA: { $avg: "$gpa" },
      totalStudents: { $sum: 1 },
      maxGPA: { $max: "$gpa" },
      minGPA: { $min: "$gpa" }
    }
  }
]);

// Group by courses
db.students.aggregate([
  { $unwind: "$courses" },
  {
    $group: {
      _id: "$courses",
      studentCount: { $sum: 1 },
      averageGPA: { $avg: "$gpa" }
    }
  },
  { $sort: { studentCount: -1 } }
]);

// Stage 3: $sort - Sort results
db.students.aggregate([
  { $sort: { gpa: -1 } },
  { $limit: 3 }
]);

// Stage 4: $project - Reshape documents
db.students.aggregate([
  {
    $project: {
      fullName: { $concat: ["$firstName", " ", "$lastName"] },
      email: 1,
      courseCount: { $size: "$courses" }
    }
  }
]);

// Stage 5: $limit and $skip - Pagination
db.students.aggregate([
  { $sort: { gpa: -1 } },
  { $skip: 0 },
  { $limit: 5 }
]);

// Complex Aggregation: Student Performance Analytics
db.students.aggregate([
  // Step 1: Filter active students
  { $match: { status: "Active" } },
  
  // Step 2: Add computed fields
  {
    $addFields: {
      gradeLevel: {
        $cond: [
          { $gte: ["$gpa", 3.7] }, "Excellent",
          { $cond: [
            { $gte: ["$gpa", 3.3] }, "Good",
            { $cond: [
              { $gte: ["$gpa", 3.0] }, "Average", "Below Average"
            ]}
          ]}
        ]
      }
    }
  },
  
  // Step 3: Group and calculate statistics
  {
    $group: {
      _id: "$gradeLevel",
      count: { $sum: 1 },
      avgGPA: { $avg: "$gpa" },
      students: { $push: "$fullName" }
    }
  },
  
  // Step 4: Sort by count
  { $sort: { count: -1 } }
]);

// Aggregation with $lookup (JOIN equivalent)
db.students.aggregate([
  {
    $lookup: {
      from: "courses",
      localField: "courses",
      foreignField: "courseCode",
      as: "courseDetails"
    }
  },
  {
    $project: {
      firstName: 1,
      lastName: 1,
      gpa: 1,
      courseDetails: { $size: "$courseDetails" }
    }
  }
]);

// 2. INDEXING - Optimize Queries
// Create simple index
db.students.createIndex({ email: 1 });
db.students.createIndex({ firstName: 1 });

// Create compound index (multiple fields)
db.students.createIndex({ gpa: -1, firstName: 1 });

// Create text index for full-text search
db.students.createIndex({ firstName: "text", lastName: "text" });

// Create unique index
db.students.createIndex({ email: 1 }, { unique: true });

// Create sparse index (excludes documents without the field)
db.students.createIndex({ phone: 1 }, { sparse: true });

// Create TTL index (auto-delete documents after expiry)
db.students.createIndex({ createdAt: 1 }, { expireAfterSeconds: 86400 });

// View all indexes on collection
db.students.getIndexes();

// Drop specific index
db.students.dropIndex("email_1");

// Drop all indexes except _id
db.students.dropIndexes();

// 3. QUERY PERFORMANCE ANALYSIS
// Explain query performance
db.students.find({ gpa: { $gte: 3.7 } }).explain("executionStats");

// Index usage analysis
db.students.aggregate([
  { $match: { firstName: "Rajesh" } }
]).explain("executionStats");

// 4. BULK OPERATIONS with Indexing
const bulk = db.students.initializeOrderedBulkOp();
bulk.find({ firstName: "Kumar" }).updateOne({ $set: { status: "Active" } });
bulk.find({ gpa: { $lt: 3.0.} }).updateMany({ $set: { status: "Probation" } });
bulk.insert({ firstName: "New", lastName: "Student", gpa: 3.5 });
bulk.execute();`,
        viva: `<div class="viva-item">
            <strong>Q1: What is the MongoDB Aggregation Pipeline?</strong>
            <p>The aggregation framework is a query optimization tool that processes data through multiple stages. Each stage transforms data: $match (filter), $group (aggregate), $project (reshape), $sort (order).</p>
        </div>
        <div class="viva-item">
            <strong>Q2: Explain \$group and \$unwind stages.</strong>
            <p>\$group groups documents by a field and calculates aggregates. \$unwind deconstructs arrays, creating one output document per array element. Often used together for complex analytics.</p>
        </div>
        <div class="viva-item">
            <strong>Q3: What is the \$lookup stage used for?</strong>
            <p>\$lookup performs a LEFT OUTER JOIN with another collection. It matches localField with foreignField and appends results as a new array field.</p>
        </div>
        <div class="viva-item">
            <strong>Q4: Why are indexes important in MongoDB?</strong>
            <p>Indexes speed up query execution by creating data structures that avoid full collection scans. They're crucial for large datasets. Trade-off: faster reads but slower writes and more memory usage.</p>
        </div>
        <div class="viva-item">
            <strong>Q5: What types of indexes exist in MongoDB?</strong>
            <p>Single field, compound (multiple fields), text (full-text search), geospatial, unique (prevents duplicates), sparse (excludes null values), TTL (auto-delete expired docs).</p>
        </div>`
    },

    exp9: {
        title: "Social Media Data Processing using NoSQL",
        problemStatement: "Import and process social media data (posts, comments, hashtags). Find trending hashtags, analyze user engagement, and perform complex aggregations.",
        objective: "Apply NoSQL concepts to real-world social media data analysis.",
        mongo: `// 1. CREATE COLLECTIONS AND IMPORT DATA
// Create posts collection
db.posts.insertMany([
  {
    _id: ObjectId(),
    postID: 1,
    userID: 101,
    username: "rajesh_k",
    content: "Just finished my database project! #DBMS #MongoDB",
    timestamp: new Date("2024-02-15T10:30:00Z"),
    likes: 45,
    comments: 8,
    hashtags: ["DBMS", "MongoDB", "Database"],
    location: "Pune"
  },
  {
    _id: ObjectId(),
    postID: 2,
    userID: 102,
    username: "priya_s",
    content: "Learning SQL joins today #SQL #Programming #Learning",
    timestamp: new Date("2024-02-15T14:20:00Z"),
    likes: 62,
    comments: 12,
    hashtags: ["SQL", "Programming", "Learning"],
    location: "Mumbai"
  },
  {
    _id: ObjectId(),
    postID: 3,
    userID: 103,
    username: "amit_p",
    content: "Web development is amazing! #WebDev #HTML #CSS #MongoDB",
    timestamp: new Date("2024-02-15T16:45:00Z"),
    likes: 35,
    comments: 5,
    hashtags: ["WebDev", "HTML", "CSS", "MongoDB"],
    location: "Delhi"
  },
  {
    _id: ObjectId(),
    postID: 4,
    userID: 101,
    username: "rajesh_k",
    content: "Completed index optimization! Performance improved 10x #DBMS #SQL",
    timestamp: new Date("2024-02-16T09:15:00Z"),
    likes: 78,
    comments: 15,
    hashtags: ["DBMS", "SQL", "Performance"],
    location: "Pune"
  },
  {
    _id: ObjectId(),
    postID: 5,
    userID: 104,
    username: "neha_sh",
    content: "MongoDB aggregation pipeline is powerful! #MongoDB #NoSQL #BigData",
    timestamp: new Date("2024-02-16T11:30:00Z"),
    likes: 92,
    comments: 22,
    hashtags: ["MongoDB", "NoSQL", "BigData"],
    location: "Bangalore"
  }
]);

// Create comments collection (for detailed analysis)
db.comments.insertMany([
  {
    commentID: 1,
    postID: 1,
    userID: 102,
    username: "priya_s",
    text: "Great work! Congratulations!",
    timestamp: new Date("2024-02-15T11:00:00Z"),
    likes: 3
  },
  {
    commentID: 2,
    postID: 1,
    userID: 104,
    username: "neha_sh",
    text: "#MongoDB #DBMS Looks awesome!",
    timestamp: new Date("2024-02-15T12:30:00Z"),
    likes: 5
  }
]);

// Create users collection
db.users.insertMany([
  {
    userID: 101,
    username: "rajesh_k",
    email: "rajesh@email.com",
    followers: 245,
    following: 102,
    joinDate: new Date("2023-06-01"),
    location: "Pune"
  },
  {
    userID: 102,
    username: "priya_s",
    email: "priya@email.com",
    followers: 318,
    following: 89,
    joinDate: new Date("2023-05-15"),
    location: "Mumbai"
  },
  {
    userID: 103,
    username: "amit_p",
    email: "amit@email.com",
    followers: 156,
    following: 201,
    joinDate: new Date("2023-08-20"),
    location: "Delhi"
  },
  {
    userID: 104,
    username: "neha_sh",
    email: "neha@email.com",
    followers: 425,
    following: 234,
    joinDate: new Date("2023-04-10"),
    location: "Bangalore"
  }
]);

// 2. FIND TRENDING HASHTAGS
// Query 1: Count hashtag frequency
db.posts.aggregate([
  { $unwind: "$hashtags" },
  {
    $group: {
      _id: "$hashtags",
      count: { $sum: 1 },
      totalLikes: { $sum: "$likes" }
    }
  },
  { $sort: { count: -1 } },
  { $limit: 10 }
]);

// Query 2: Trending hashtags with engagement rate
db.posts.aggregate([
  { $unwind: "$hashtags" },
  {
    $group: {
      _id: "$hashtags",
      postCount: { $sum: 1 },
      totalLikes: { $sum: "$likes" },
      totalComments: { $sum: "$comments" },
      avgLikes: { $avg: "$likes" }
    }
  },
  {
    $addFields: {
      engagementRate: {
        $round: [
          { $divide: [{ $add: ["$totalLikes", "$totalComments"] }, "$postCount"] },
          2
        ]
      }
    }
  },
  { $sort: { engagementRate: -1 } }
]);

// 3. USER ENGAGEMENT ANALYSIS
// Query 3: Top engaged users
db.posts.aggregate([
  {
    $group: {
      _id: "$userID",
      username: { $first: "$username" },
      totalPosts: { $sum: 1 },
      totalLikes: { $sum: "$likes" },
      totalComments: { $sum: "$comments" },
      avgLikesPerPost: { $avg: "$likes" }
    }
  },
  { $sort: { totalLikes: -1 } },
  { $limit: 5 }
]);

// Query 4: Location-wise post analysis
db.posts.aggregate([
  {
    $group: {
      _id: "$location",
      postCount: { $sum: 1 },
      totalEngagement: { $sum: { $add: ["$likes", "$comments"] } },
      avgEngagement: { $avg: { $add: ["$likes", "$comments"] } }
    }
  },
  { $sort: { totalEngagement: -1 } }
]);

// 4. TIME-BASED ANALYSIS
// Query 5: Posts by date
db.posts.aggregate([
  {
    $group: {
      _id: {
        $dateToString: { format: "%Y-%m-%d", date: "$timestamp" }
      },
      postCount: { $sum: 1 },
      totalLikes: { $sum: "$likes" }
    }
  },
  { $sort: { _id: -1 } }
]);

// 5. COMPLEX AGGREGATION WITH LOOKUP
// Query 6: Posts with user details and engagement
db.posts.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userID",
      foreignField: "userID",
      as: "userInfo"
    }
  },
  { $unwind: "$userInfo" },
  {
    $project: {
      username: 1,
      content: 1,
      likes: 1,
      comments: 1,
      hashtags: 1,
      "userInfo.followers": 1,
      "userInfo.following": 1
    }
  },
  { $sort: { likes: -1 } }
]);

// 6. TEXT SEARCH ON POSTS
// Create text index
db.posts.createIndex({ content: "text", hashtags: "text" });

// Search for posts about MongoDB
db.posts.find({ $text: { $search: "MongoDB" } });

// 7. AGGREGATION: Most Influential Users
db.posts.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userID",
      foreignField: "userID",
      as: "user"
    }
  },
  { $unwind: "$user" },
  {
    $group: {
      _id: "$userID",
      username: { $first: "$username" },
      followers: { $first: "$user.followers" },
      posts: { $sum: 1 },
      totalLikes: { $sum: "$likes" },
      influenceScore: {
        $sum: { $multiply: ["$likes", { $divide: ["$user.followers", 100] }] }
      }
    }
  },
  { $sort: { influenceScore: -1 } },
  { $limit: 5 }
]);

// 8. HASHTAG CO-OCCURRENCE ANALYSIS
db.posts.aggregate([
  { $unwind: "$hashtags" },
  {
    $group: {
      _id: "$hashtags",
      coOccurringTags: { $push: "$hashtags" },
      frequency: { $sum: 1 }
    }
  },
  { $sort: { frequency: -1 } },
  { $limit: 5 }
]);`,
        viva: `<div class="viva-item">
            <strong>Q1: How do you extract and analyze hashtags from posts?</strong>
            <p>Use \$unwind to deconstruct the hashtags array into individual documents, then \$group by hashtag with \$sum to count frequency. This creates a hashtag popularity ranking.</p>
        </div>
        <div class="viva-item">
            <strong>Q2: What is engagement rate and how is it calculated?</strong>
            <p>Engagement rate = (Total Likes + Total Comments) / Number of Posts. It shows audience interaction. Higher engagement indicates more valuable content.</p>
        </div>
        <div class="viva-item">
            <strong>Q3: How do you find trending content?</strong>
            <p>Group posts by relevant fields (hashtags, location, time), calculate metrics (likes, comments, count), add engagement rate, and sort by descending engagement.</p>
        </div>
        <div class="viva-item">
            <strong>Q4: What is the purpose of \$lookup in social media analysis?</strong>
            <p>\$lookup joins posts with users data to get user metrics (followers, following). This enables influencer identification and audience analysis.</p>
        </div>
        <div class="viva-item">
            <strong>Q5: How do you identify influencers?</strong>
            <p>Combine user followers with their post engagement. Create an influence score = total likes × (followers / 100). This identifies users with broad reach and high engagement.</p>
        </div>`
    }
};
