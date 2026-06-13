/**
 * SQL Practice Platform - Questions Database (112 Questions)
 * Contains schemas, mock data, and metadata for 5 distinct database scenarios:
 * 1. hr - HR Employee Management
 * 2. ecommerce - E-commerce Retail & Orders
 * 3. analytics - Web Views, Logins & User Events
 * 4. social - Social Network Connections & Tweets
 * 5. finance - Financial Accounts & Transactions
 */

const SCENARIOS = {
  hr: {
    name: "Employee HR Database",
    schemaSql: `
      CREATE TABLE departments (
        department_id INTEGER PRIMARY KEY,
        department_name VARCHAR(50) NOT NULL,
        location VARCHAR(50)
      );

      CREATE TABLE jobs (
        job_id VARCHAR(10) PRIMARY KEY,
        job_title VARCHAR(50) NOT NULL,
        min_salary DECIMAL(10,2),
        max_salary DECIMAL(10,2)
      );

      CREATE TABLE employees (
        employee_id INTEGER PRIMARY KEY,
        first_name VARCHAR(50) NOT NULL,
        last_name VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE,
        hire_date DATE NOT NULL,
        job_id VARCHAR(10),
        salary DECIMAL(10,2),
        manager_id INTEGER,
        department_id INTEGER,
        FOREIGN KEY (job_id) REFERENCES jobs(job_id),
        FOREIGN KEY (department_id) REFERENCES departments(department_id),
        FOREIGN KEY (manager_id) REFERENCES employees(employee_id)
      );

      CREATE TABLE salary_history (
        employee_id INTEGER,
        start_date DATE,
        end_date DATE,
        salary DECIMAL(10,2),
        PRIMARY KEY (employee_id, start_date),
        FOREIGN KEY (employee_id) REFERENCES employees(employee_id)
      );

      CREATE TABLE customers (
        customer_id INTEGER PRIMARY KEY,
        first_name VARCHAR(50) NOT NULL,
        last_name VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE,
        city VARCHAR(50),
        country VARCHAR(50),
        signup_date DATE
      );

      -- Seed Departments
      INSERT INTO departments VALUES (10, 'Executive', 'New York');
      INSERT INTO departments VALUES (20, 'HR', 'Chicago');
      INSERT INTO departments VALUES (30, 'Sales', 'New York');
      INSERT INTO departments VALUES (40, 'Marketing', 'San Francisco');
      INSERT INTO departments VALUES (50, 'Finance', 'Chicago');
      INSERT INTO departments VALUES (60, 'IT', 'San Francisco');

      -- Seed Customers (for UNION queries)
      INSERT INTO customers VALUES (1, 'Jane', 'Client', 'jane.client@gmail.com', 'New York', 'USA', '2025-01-15');
      INSERT INTO customers VALUES (2, 'Bob', 'Buyer', 'bob.buyer@yahoo.com', 'Chicago', 'USA', '2025-02-10');
      INSERT INTO customers VALUES (3, 'Alice', 'Smith', 'alice.smith@email.com', 'New York', 'USA', '2025-01-15');

      -- Seed Jobs
      INSERT INTO jobs VALUES ('CEO', 'Chief Executive Officer', 150000.00, 300000.00);
      INSERT INTO jobs VALUES ('HR_MGR', 'Human Resources Manager', 60000.00, 120000.00);
      INSERT INTO jobs VALUES ('SA_REP', 'Sales Representative', 40000.00, 90000.00);
      INSERT INTO jobs VALUES ('MK_REP', 'Marketing Representative', 45000.00, 95000.00);
      INSERT INTO jobs VALUES ('FI_ACC', 'Finance Manager', 70000.00, 140000.00);
      INSERT INTO jobs VALUES ('IT_PROG', 'IT Programmer', 60000.00, 130000.00);
      INSERT INTO jobs VALUES ('SA_MGR', 'Sales Manager', 80000.00, 160000.00);

      -- Seed Employees
      INSERT INTO employees VALUES (100, 'Steven', 'King', 'steven.king@company.com', '2018-06-17', 'CEO', 24000.00, NULL, 10);
      INSERT INTO employees VALUES (101, 'Neena', 'Kochhar', 'neena.kochhar@company.com', '2019-09-21', 'HR_MGR', 17000.00, 100, 20);
      INSERT INTO employees VALUES (102, 'Lex', 'De Haan', 'lex.dehaan@company.com', '2019-01-13', 'IT_PROG', 17000.00, 100, 60);
      INSERT INTO employees VALUES (103, 'Alexander', 'Hunold', 'alexander.hunold@company.com', '2020-01-03', 'IT_PROG', 9000.00, 102, 60);
      INSERT INTO employees VALUES (104, 'Bruce', 'Ernst', 'bruce.ernst@company.com', '2020-05-21', 'IT_PROG', 6000.00, 103, 60);
      INSERT INTO employees VALUES (105, 'David', 'Austin', 'david.austin@company.com', '2021-06-25', 'IT_PROG', 4800.00, 103, 60);
      INSERT INTO employees VALUES (106, 'Valli', 'Pataballa', 'valli.pataballa@company.com', '2021-02-05', 'IT_PROG', 4800.00, 103, 60);
      INSERT INTO employees VALUES (107, 'Diana', 'Lorentz', 'diana.lorentz@company.com', '2022-02-07', 'IT_PROG', 4200.00, 103, 60);
      INSERT INTO employees VALUES (108, 'Nancy', 'Greenberg', 'nancy.greenberg@company.com', '2017-08-17', 'FI_ACC', 12008.00, 101, 50);
      INSERT INTO employees VALUES (109, 'Daniel', 'Faviet', 'daniel.faviet@company.com', '2018-08-16', 'FI_ACC', 9000.00, 108, 50);
      INSERT INTO employees VALUES (110, 'John', 'Chen', 'john.chen@company.com', '2019-09-28', 'FI_ACC', 8200.00, 108, 50);
      INSERT INTO employees VALUES (111, 'Ismael', 'Sciarra', 'ismael.sciarra@company.com', '2019-09-30', 'FI_ACC', 7700.00, 108, 50);
      INSERT INTO employees VALUES (112, 'Jose Manuel', 'Urman', 'jose.urman@company.com', '2020-03-07', 'FI_ACC', 7800.00, 108, 50);
      INSERT INTO employees VALUES (113, 'Luis', 'Popp', 'luis.popp@company.com', '2021-12-07', 'FI_ACC', 6900.00, 108, 50);
      INSERT INTO employees VALUES (114, 'Den', 'Raphaely', 'den.raphaely@company.com', '2017-12-07', 'SA_MGR', 11000.00, 100, 30);
      INSERT INTO employees VALUES (115, 'Alexander', 'Khoo', 'alexander.khoo@company.com', '2018-05-18', 'SA_REP', 3100.00, 114, 30);
      INSERT INTO employees VALUES (116, 'Shelli', 'Baida', 'shelli.baida@company.com', '2019-12-24', 'SA_REP', 2900.00, 114, 30);
      INSERT INTO employees VALUES (117, 'Sigal', 'Tobias', 'sigal.tobias@company.com', '2020-07-24', 'SA_REP', 2800.00, 114, 30);
      INSERT INTO employees VALUES (118, 'Guy', 'Himuro', 'guy.himuro@company.com', '2021-11-15', 'SA_REP', 2600.00, 114, 30);
      INSERT INTO employees VALUES (119, 'Karen', 'Colmenares', 'karen.colmenares@company.com', '2022-08-10', 'SA_REP', 2500.00, 114, 30);
      INSERT INTO employees VALUES (120, 'Matthew', 'Weiss', 'matthew.weiss@company.com', '2019-07-18', 'MK_REP', 8000.00, 101, 40);
      INSERT INTO employees VALUES (121, 'Adam', 'Fripp', 'adam.fripp@company.com', '2020-04-10', 'MK_REP', 8200.00, 101, 40);

      -- Seed Salary History
      INSERT INTO salary_history VALUES (100, '2018-06-17', '2020-06-17', 22000.00);
      INSERT INTO salary_history VALUES (100, '2020-06-18', '9999-12-31', 24000.00);
      INSERT INTO salary_history VALUES (103, '2020-01-03', '2021-01-03', 8000.00);
      INSERT INTO salary_history VALUES (103, '2021-01-04', '9999-12-31', 9000.00);
      INSERT INTO salary_history VALUES (108, '2017-08-17', '2019-08-17', 11000.00);
      INSERT INTO salary_history VALUES (108, '2019-08-18', '9999-12-31', 12008.00);
      INSERT INTO salary_history VALUES (114, '2017-12-07', '2020-12-07', 10000.00);
      INSERT INTO salary_history VALUES (114, '2020-12-08', '9999-12-31', 11000.00);
    `
  },
  ecommerce: {
    name: "E-Commerce Database",
    schemaSql: `
      CREATE TABLE customers (
        customer_id INTEGER PRIMARY KEY,
        first_name VARCHAR(50) NOT NULL,
        last_name VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE,
        city VARCHAR(50),
        country VARCHAR(50),
        signup_date DATE NOT NULL
      );

      CREATE TABLE products (
        product_id INTEGER PRIMARY KEY,
        product_name VARCHAR(100) NOT NULL,
        category VARCHAR(50),
        price DECIMAL(10,2) NOT NULL,
        stock_quantity INTEGER NOT NULL
      );

      CREATE TABLE orders (
        order_id INTEGER PRIMARY KEY,
        customer_id INTEGER,
        order_date DATE NOT NULL,
        total_amount DECIMAL(10,2) NOT NULL,
        status VARCHAR(20) DEFAULT 'Pending',
        FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
      );

      CREATE TABLE order_items (
        order_item_id INTEGER PRIMARY KEY,
        order_id INTEGER,
        product_id INTEGER,
        quantity INTEGER NOT NULL,
        unit_price DECIMAL(10,2) NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(order_id),
        FOREIGN KEY (product_id) REFERENCES products(product_id)
      );

      CREATE TABLE returns (
        return_id INTEGER PRIMARY KEY,
        order_item_id INTEGER,
        return_date DATE NOT NULL,
        reason VARCHAR(255),
        refund_amount DECIMAL(10,2),
        FOREIGN KEY (order_item_id) REFERENCES order_items(order_item_id)
      );

      CREATE TABLE departments (
        department_id INTEGER PRIMARY KEY,
        department_name VARCHAR(50) NOT NULL,
        location VARCHAR(50)
      );

      -- Seed Customers
      INSERT INTO customers VALUES (1, 'Alice', 'Smith', 'alice.smith@email.com', 'New York', 'USA', '2025-01-15');
      INSERT INTO customers VALUES (2, 'Bob', 'Jones', 'bob.jones@email.com', 'London', 'UK', '2025-02-10');
      INSERT INTO customers VALUES (3, 'Charlie', 'Brown', 'charlie.brown@email.com', 'Paris', 'France', '2025-03-05');
      INSERT INTO customers VALUES (4, 'David', 'Miller', 'david.miller@email.com', 'New York', 'USA', '2025-03-12');
      INSERT INTO customers VALUES (5, 'Emma', 'Davis', 'emma.davis@email.com', 'Toronto', 'Canada', '2025-04-01');

      -- Seed Departments (for INTERSECT queries)
      INSERT INTO departments VALUES (1, 'HQ', 'New York');
      INSERT INTO departments VALUES (2, 'Branch', 'London');
      INSERT INTO departments VALUES (3, 'Store', 'Paris');
      INSERT INTO customers VALUES (6, 'Frank', 'Wilson', 'frank.wilson@email.com', 'Sydney', 'Australia', '2025-04-18');
      INSERT INTO customers VALUES (7, 'Grace', 'Lee', 'grace.lee@email.com', 'London', 'UK', '2025-04-20');
      INSERT INTO customers VALUES (8, 'Henry', 'Taylor', 'henry.taylor@email.com', 'Berlin', 'Germany', '2025-05-01');
      INSERT INTO customers VALUES (9, 'Ivy', 'Thomas', 'ivy.thomas@email.com', 'Tokyo', 'Japan', '2025-05-15');
      INSERT INTO customers VALUES (10, 'Jack', 'White', 'jack.white@email.com', 'New York', 'USA', '2025-06-01');

      -- Seed Products
      INSERT INTO products VALUES (101, 'iPhone 15 Pro', 'Electronics', 999.99, 50);
      INSERT INTO products VALUES (102, 'Samsung Galaxy S24', 'Electronics', 799.99, 40);
      INSERT INTO products VALUES (103, 'MacBook Air M3', 'Electronics', 1199.99, 15);
      INSERT INTO products VALUES (104, 'Leather Jacket', 'Apparel', 149.99, 30);
      INSERT INTO products VALUES (105, 'Running Shoes', 'Apparel', 89.99, 100);
      INSERT INTO products VALUES (106, 'Wireless Headphones', 'Electronics', 199.99, 75);
      INSERT INTO products VALUES (107, 'Coffee Maker', 'Home & Kitchen', 79.99, 0);
      INSERT INTO products VALUES (108, 'Air Fryer', 'Home & Kitchen', 129.99, 25);
      INSERT INTO products VALUES (109, 'Denim Jeans', 'Apparel', 59.99, 120);

      -- Seed Orders
      INSERT INTO orders VALUES (2001, 1, '2025-01-20', 1199.98, 'Shipped');
      INSERT INTO orders VALUES (2002, 2, '2025-02-15', 799.99, 'Shipped');
      INSERT INTO orders VALUES (2003, 3, '2025-03-08', 209.98, 'Completed');
      INSERT INTO orders VALUES (2004, 1, '2025-03-10', 999.99, 'Completed');
      INSERT INTO orders VALUES (2005, 4, '2025-03-15', 149.99, 'Shipped');
      INSERT INTO orders VALUES (2006, 5, '2025-04-05', 1399.98, 'Shipped');
      INSERT INTO orders VALUES (2007, 2, '2025-04-12', 179.98, 'Cancelled');
      INSERT INTO orders VALUES (2008, 6, '2025-04-22', 999.99, 'Completed');
      INSERT INTO orders VALUES (2009, 7, '2025-05-02', 129.99, 'Completed');
      INSERT INTO orders VALUES (2010, 8, '2025-05-10', 239.98, 'Shipped');
      INSERT INTO orders VALUES (2011, 4, '2025-05-18', 199.99, 'Completed');
      INSERT INTO orders VALUES (2012, 1, '2025-06-02', 89.99, 'Pending');
      INSERT INTO orders VALUES (2013, 9, '2025-06-05', 999.99, 'Completed');

      -- Seed Order Items
      INSERT INTO order_items VALUES (3001, 2001, 106, 1, 199.99);
      INSERT INTO order_items VALUES (3002, 2001, 101, 1, 999.99);
      INSERT INTO order_items VALUES (3003, 2002, 102, 1, 799.99);
      INSERT INTO order_items VALUES (3004, 2003, 104, 1, 149.99);
      INSERT INTO order_items VALUES (3005, 2003, 109, 1, 59.99);
      INSERT INTO order_items VALUES (3006, 2004, 101, 1, 999.99);
      INSERT INTO order_items VALUES (3007, 2005, 104, 1, 149.99);
      INSERT INTO order_items VALUES (3008, 2006, 103, 1, 1199.99);
      INSERT INTO order_items VALUES (3009, 2006, 106, 1, 199.99);
      INSERT INTO order_items VALUES (3010, 2007, 105, 2, 89.99);
      INSERT INTO order_items VALUES (3011, 2008, 101, 1, 999.99);
      INSERT INTO order_items VALUES (3012, 2009, 108, 1, 129.99);
      INSERT INTO order_items VALUES (3013, 2010, 108, 1, 129.99);
      INSERT INTO order_items VALUES (3014, 2010, 105, 1, 89.99);
      INSERT INTO order_items VALUES (3015, 2010, 107, 0, 79.99);
      INSERT INTO order_items VALUES (3016, 2011, 106, 1, 199.99);
      INSERT INTO order_items VALUES (3017, 2012, 105, 1, 89.99);
      INSERT INTO order_items VALUES (3018, 2013, 101, 1, 999.99);

      -- Seed Returns
      INSERT INTO returns VALUES (4001, 3004, '2025-03-12', 'Size too large', 149.99);
      INSERT INTO returns VALUES (4002, 3009, '2025-04-10', 'Defective sound', 199.99);
    `
  },
  analytics: {
    name: "Web Analytics Database",
    schemaSql: `
      CREATE TABLE users (
        user_id INTEGER PRIMARY KEY,
        username VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE,
        signup_date DATE NOT NULL,
        country VARCHAR(50),
        device VARCHAR(20)
      );

      CREATE TABLE page_views (
        view_id INTEGER PRIMARY KEY,
        user_id INTEGER,
        page_path VARCHAR(100) NOT NULL,
        view_timestamp TIMESTAMP NOT NULL,
        duration_seconds INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(user_id)
      );

      CREATE TABLE logins (
        login_id INTEGER PRIMARY KEY,
        user_id INTEGER,
        login_timestamp TIMESTAMP NOT NULL,
        ip_address VARCHAR(45),
        success BOOLEAN NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(user_id)
      );

      CREATE TABLE events (
        event_id INTEGER PRIMARY KEY,
        user_id INTEGER,
        event_type VARCHAR(50) NOT NULL,
        event_timestamp TIMESTAMP NOT NULL,
        properties TEXT,
        FOREIGN KEY (user_id) REFERENCES users(user_id)
      );

      -- Seed Users
      INSERT INTO users VALUES (1, 'john_d', 'john@gmail.com', '2026-05-01', 'USA', 'Desktop');
      INSERT INTO users VALUES (2, 'mary_s', 'mary@yahoo.com', '2026-05-02', 'Canada', 'Mobile');
      INSERT INTO users VALUES (3, 'alex_w', 'alex@gmail.com', '2026-05-05', 'UK', 'Mobile');
      INSERT INTO users VALUES (4, 'lisa_t', 'lisa@gmail.com', '2026-05-10', 'USA', 'Tablet');
      INSERT INTO users VALUES (5, 'peter_k', 'peter@outlook.com', '2026-05-15', 'Germany', 'Desktop');
      INSERT INTO users VALUES (6, 'lucy_j', 'lucy@gmail.com', '2026-05-20', 'France', 'Mobile');

      -- Seed Logins (Streaks, activity patterns)
      INSERT INTO logins VALUES (1001, 1, '2026-05-01 09:00:00', '192.168.1.1', 1);
      INSERT INTO logins VALUES (1002, 1, '2026-05-02 10:15:00', '192.168.1.1', 1);
      INSERT INTO logins VALUES (1003, 1, '2026-05-03 08:45:00', '192.168.1.1', 1);
      INSERT INTO logins VALUES (1004, 1, '2026-05-04 11:00:00', '192.168.1.5', 0); -- Failed
      INSERT INTO logins VALUES (1005, 1, '2026-05-04 11:01:00', '192.168.1.1', 1); -- Succeeds
      INSERT INTO logins VALUES (1006, 1, '2026-05-05 09:30:00', '192.168.1.1', 1);
      INSERT INTO logins VALUES (1007, 2, '2026-05-02 14:00:00', '24.120.4.8', 1);
      INSERT INTO logins VALUES (1008, 2, '2026-05-05 15:30:00', '24.120.4.8', 1);
      INSERT INTO logins VALUES (1009, 3, '2026-05-05 18:00:00', '82.4.91.22', 1);
      INSERT INTO logins VALUES (1010, 3, '2026-05-06 19:10:00', '82.4.91.22', 1);
      INSERT INTO logins VALUES (1011, 3, '2026-05-07 17:40:00', '82.4.91.22', 1);
      INSERT INTO logins VALUES (1012, 4, '2026-05-10 10:00:00', '71.8.99.12', 1);
      INSERT INTO logins VALUES (1013, 4, '2026-05-11 11:30:00', '71.8.99.12', 1);
      INSERT INTO logins VALUES (1014, 5, '2026-05-15 08:00:00', '93.10.22.4', 1);
      INSERT INTO logins VALUES (1015, 5, '2026-05-17 08:30:00', '93.10.22.4', 1);

      -- Seed Page Views
      INSERT INTO page_views VALUES (2001, 1, '/home', '2026-05-01 09:00:05', 45);
      INSERT INTO page_views VALUES (2002, 1, '/products', '2026-05-01 09:00:50', 120);
      INSERT INTO page_views VALUES (2003, 1, '/cart', '2026-05-01 09:02:50', 30);
      INSERT INTO page_views VALUES (2004, 1, '/checkout', '2026-05-01 09:03:20', 180);
      INSERT INTO page_views VALUES (2005, 2, '/home', '2026-05-02 14:00:10', 60);
      INSERT INTO page_views VALUES (2006, 2, '/products', '2026-05-02 14:01:10', 15);
      INSERT INTO page_views VALUES (2007, 3, '/home', '2026-05-05 18:00:05', 20);
      INSERT INTO page_views VALUES (2008, 3, '/about', '2026-05-05 18:00:25', 90);
      INSERT INTO page_views VALUES (2009, 3, '/products', '2026-05-05 18:01:55', 300);
      INSERT INTO page_views VALUES (2010, 4, '/home', '2026-05-10 10:00:10', 40);
      INSERT INTO page_views VALUES (2011, 4, '/cart', '2026-05-10 10:00:50', 250); -- Abandoned
      INSERT INTO page_views VALUES (2012, 1, '/home', '2026-05-02 10:15:05', 30);
      INSERT INTO page_views VALUES (2013, 1, '/products', '2026-05-02 10:15:35', 80);
      INSERT INTO page_views VALUES (2014, 5, '/home', '2026-05-15 08:00:10', 15);
      INSERT INTO page_views VALUES (2015, 6, '/home', '2026-05-20 09:00:00', 50);

      -- Seed Events
      INSERT INTO events VALUES (3001, 1, 'click_ad', '2026-05-01 09:00:15', '{"ad_id": 12, "campaign": "spring_sale"}');
      INSERT INTO events VALUES (3002, 1, 'add_to_cart', '2026-05-01 09:02:55', '{"product_id": 101, "price": 999.99}');
      INSERT INTO events VALUES (3003, 1, 'purchase', '2026-05-01 09:04:10', '{"order_id": 2001, "total": 1199.98}');
      INSERT INTO events VALUES (3004, 4, 'add_to_cart', '2026-05-10 10:01:20', '{"product_id": 106, "price": 199.99}');
    `
  },
  social: {
    name: "Social Network Database",
    schemaSql: `
      CREATE TABLE users (
        user_id INTEGER PRIMARY KEY,
        name VARCHAR(50) NOT NULL,
        join_date DATE NOT NULL
      );

      CREATE TABLE friendships (
        user_id1 INTEGER,
        user_id2 INTEGER,
        establish_date DATE NOT NULL,
        PRIMARY KEY (user_id1, user_id2),
        FOREIGN KEY (user_id1) REFERENCES users(user_id),
        FOREIGN KEY (user_id2) REFERENCES users(user_id)
      );

      CREATE TABLE tweets (
        tweet_id INTEGER PRIMARY KEY,
        user_id INTEGER,
        tweet_text VARCHAR(280) NOT NULL,
        tweet_date TIMESTAMP NOT NULL,
        likes_count INTEGER DEFAULT 0,
        FOREIGN KEY (user_id) REFERENCES users(user_id)
      );

      -- Seed Users
      INSERT INTO users VALUES (1, 'Alice', '2025-01-01');
      INSERT INTO users VALUES (2, 'Bob', '2025-01-10');
      INSERT INTO users VALUES (3, 'Charlie', '2025-01-15');
      INSERT INTO users VALUES (4, 'David', '2025-02-01');
      INSERT INTO users VALUES (5, 'Eve', '2025-02-15');

      -- Seed Friendships (undirected relationships, represented in both directions)
      INSERT INTO friendships VALUES (1, 2, '2025-01-12');
      INSERT INTO friendships VALUES (2, 1, '2025-01-12');
      INSERT INTO friendships VALUES (1, 3, '2025-01-20');
      INSERT INTO friendships VALUES (3, 1, '2025-01-20');
      INSERT INTO friendships VALUES (2, 3, '2025-01-25');
      INSERT INTO friendships VALUES (3, 2, '2025-01-25');
      INSERT INTO friendships VALUES (3, 4, '2025-02-05');
      INSERT INTO friendships VALUES (4, 3, '2025-02-05');
      INSERT INTO friendships VALUES (4, 5, '2025-02-20');
      INSERT INTO friendships VALUES (5, 4, '2025-02-20');

      -- Seed Tweets
      INSERT INTO tweets VALUES (1001, 1, 'Beautiful day today!', '2025-01-05 10:00:00', 15);
      INSERT INTO tweets VALUES (1002, 1, 'Working on a new SQL practice app.', '2025-01-15 14:30:00', 45);
      INSERT INTO tweets VALUES (1003, 2, 'Who wants to grab coffee?', '2025-01-20 09:00:00', 5);
      INSERT INTO tweets VALUES (1004, 3, 'Loved the new movie!', '2025-02-01 21:00:00', 120);
      INSERT INTO tweets VALUES (1005, 4, 'SQL joins are amazing.', '2025-02-10 11:00:00', 30);
      INSERT INTO tweets VALUES (1006, 5, 'Learning databases is fun!', '2025-02-18 16:00:00', 18);
      INSERT INTO tweets VALUES (1007, 3, 'Coffee and coding matches best.', '2025-02-22 08:30:00', 80);
    `
  },
  finance: {
    name: "Financial Transactions Database",
    schemaSql: `
      CREATE TABLE accounts (
        account_id INTEGER PRIMARY KEY,
        customer_id INTEGER,
        account_type VARCHAR(20) NOT NULL,
        balance DECIMAL(15,2) DEFAULT 0.00,
        open_date DATE NOT NULL
      );

      CREATE TABLE transactions (
        transaction_id INTEGER PRIMARY KEY,
        account_id INTEGER,
        transaction_type VARCHAR(10) NOT NULL, -- 'Deposit', 'Withdraw'
        amount DECIMAL(12,2) NOT NULL,
        transaction_timestamp TIMESTAMP NOT NULL,
        merchant VARCHAR(100),
        FOREIGN KEY (account_id) REFERENCES accounts(account_id)
      );

      -- Seed Accounts
      INSERT INTO accounts VALUES (10001, 101, 'Checking', 5400.50, '2025-01-10');
      INSERT INTO accounts VALUES (10002, 101, 'Savings', 25000.00, '2025-01-10');
      INSERT INTO accounts VALUES (10003, 102, 'Checking', 120.00, '2025-02-15');
      INSERT INTO accounts VALUES (10004, 103, 'Checking', 9850.75, '2025-03-01');
      INSERT INTO accounts VALUES (10005, 103, 'Savings', 500.00, '2025-03-15');
      INSERT INTO accounts VALUES (10006, 104, 'Checking', 3200.00, '2025-04-01');

      -- Seed Transactions
      INSERT INTO transactions VALUES (50001, 10001, 'Deposit', 1500.00, '2025-01-11 09:00:00', 'Employer ACH');
      INSERT INTO transactions VALUES (50002, 10001, 'Withdraw', 45.20, '2025-01-12 12:30:00', 'Starbucks');
      INSERT INTO transactions VALUES (50003, 10001, 'Withdraw', 120.00, '2025-01-14 18:45:00', 'Walmart');
      INSERT INTO transactions VALUES (50004, 10003, 'Deposit', 200.00, '2025-02-16 10:00:00', 'Cash Deposit');
      INSERT INTO transactions VALUES (50005, 10003, 'Withdraw', 80.00, '2025-02-18 15:30:00', 'Target');
      INSERT INTO transactions VALUES (50006, 10004, 'Deposit', 5000.00, '2025-03-02 09:00:00', 'Wire Transfer');
      INSERT INTO transactions VALUES (50007, 10004, 'Withdraw', 150.00, '2025-03-05 11:20:00', 'Amazon');
      INSERT INTO transactions VALUES (50008, 10001, 'Withdraw', 2000.00, '2025-01-20 14:00:00', 'Online Transfer to Savings');
      INSERT INTO transactions VALUES (50009, 10002, 'Deposit', 2000.00, '2025-01-20 14:00:00', 'Transfer from Checking');
      INSERT INTO transactions VALUES (50010, 10006, 'Deposit', 3200.00, '2025-04-01 10:00:00', 'Opening Balance');
      INSERT INTO transactions VALUES (50011, 10001, 'Withdraw', 12.50, '2025-01-25 08:15:00', 'Dunkin Donuts');
      INSERT INTO transactions VALUES (50012, 10004, 'Withdraw', 350.00, '2025-03-10 16:40:00', 'Costco');
      INSERT INTO transactions VALUES (50013, 10004, 'Withdraw', 12.99, '2025-03-12 05:00:00', 'Netflix');
    `
  }
};

const QUESTIONS = [
  // ==========================================
  // TOPIC 1: BASIC SELECT & FILTERING (1-10)
  // ==========================================
  {
    id: 1,
    topic: "Basic SELECT & Filtering",
    difficulty: "Easy",
    title: "All Employees Projection",
    scenario: "hr",
    description: "Write a query to retrieve the `first_name`, `last_name`, and `salary` of all employees in the database.",
    solutionSql: "SELECT first_name, last_name, salary FROM employees;",
    ordered: false
  },
  {
    id: 2,
    topic: "Basic SELECT & Filtering",
    difficulty: "Easy",
    title: "Filtering IT Staff",
    scenario: "hr",
    description: "Write a query to retrieve `employee_id`, `first_name`, `last_name` and `salary` for employees who work in IT (department_id = 60).",
    solutionSql: "SELECT employee_id, first_name, last_name, salary FROM employees WHERE department_id = 60;",
    ordered: false
  },
  {
    id: 3,
    topic: "Basic SELECT & Filtering",
    difficulty: "Easy",
    title: "High Earners in HR",
    scenario: "hr",
    description: "Find the `first_name`, `last_name`, and `salary` of employees in department 20 (HR) who earn more than $10,000.",
    solutionSql: "SELECT first_name, last_name, salary FROM employees WHERE department_id = 20 AND salary > 10000;",
    ordered: false
  },
  {
    id: 4,
    topic: "Basic SELECT & Filtering",
    difficulty: "Easy",
    title: "Out of Stock Products",
    scenario: "ecommerce",
    description: "Identify all products with a `stock_quantity` of exactly 0. Return the `product_name`, `category`, and `price`.",
    solutionSql: "SELECT product_name, category, price FROM products WHERE stock_quantity = 0;",
    ordered: false
  },
  {
    id: 5,
    topic: "Basic SELECT & Filtering",
    difficulty: "Medium",
    title: "High Value Products Search",
    scenario: "ecommerce",
    description: "Find all products in the 'Electronics' category that cost between $200 and $1,000. Return the `product_name`, `price`, and `stock_quantity`, ordered by `price` descending.",
    solutionSql: "SELECT product_name, price, stock_quantity FROM products WHERE category = 'Electronics' AND price BETWEEN 200 AND 1000 ORDER BY price DESC;",
    ordered: true
  },
  {
    id: 6,
    topic: "Basic SELECT & Filtering",
    difficulty: "Medium",
    title: "Sales Reps Directory",
    scenario: "hr",
    description: "Find the `first_name`, `last_name`, and `email` of all employees whose `job_id` is 'SA_REP'. Sort the results alphabetically by their `last_name`.",
    solutionSql: "SELECT first_name, last_name, email FROM employees WHERE job_id = 'SA_REP' ORDER BY last_name ASC;",
    ordered: true
  },
  {
    id: 7,
    topic: "Basic SELECT & Filtering",
    difficulty: "Medium",
    title: "Gmail Users Mobile",
    scenario: "analytics",
    description: "Search for all users whose email ends with '@gmail.com' and who registered using a 'Mobile' device. Return their `username`, `email`, and `country`.",
    solutionSql: "SELECT username, email, country FROM users WHERE email LIKE '%@gmail.com' AND device = 'Mobile';",
    ordered: false
  },
  {
    id: 8,
    topic: "Basic SELECT & Filtering",
    difficulty: "Hard",
    title: "Strict Order Criteria",
    scenario: "ecommerce",
    description: "Select all orders that have a status of 'Shipped' or 'Completed', a `total_amount` strictly greater than $500, and were placed after '2025-02-01'. Return the `order_id`, `order_date`, and `total_amount`, sorted by `order_date` ascending.",
    solutionSql: "SELECT order_id, order_date, total_amount FROM orders WHERE status IN ('Shipped', 'Completed') AND total_amount > 500 AND order_date > '2025-02-01' ORDER BY order_date ASC;",
    ordered: true
  },
  {
    id: 9,
    topic: "Basic SELECT & Filtering",
    difficulty: "Hard",
    title: "US and UK Customer Subsegment",
    scenario: "ecommerce",
    description: "Find all customers whose country is either 'USA' or 'UK', whose sign-up date is before '2025-04-15', and whose first name contains the letter 'a' (case-insensitive). Return `customer_id`, `first_name`, `last_name`, and `country`, sorted by `signup_date` descending.",
    solutionSql: "SELECT customer_id, first_name, last_name, country FROM customers WHERE country IN ('USA', 'UK') AND signup_date < '2025-04-15' AND (first_name LIKE '%a%' OR first_name LIKE '%A%') ORDER BY signup_date DESC;",
    ordered: true
  },
  {
    id: 10,
    topic: "Basic SELECT & Filtering",
    difficulty: "Hard",
    title: "Web Analytics Device Segmentation",
    scenario: "analytics",
    description: "Find all page views for path '/products' or '/cart' with a duration between 60 and 300 seconds (inclusive) from users on 'Mobile' or 'Tablet' devices (need to join users). Return `view_id`, `page_path`, and `duration_seconds` ordered by duration descending.",
    solutionSql: "SELECT pv.view_id, pv.page_path, pv.duration_seconds FROM page_views pv JOIN users u ON pv.user_id = u.user_id WHERE pv.page_path IN ('/products', '/cart') AND pv.duration_seconds BETWEEN 60 AND 300 AND u.device IN ('Mobile', 'Tablet') ORDER BY pv.duration_seconds DESC;",
    ordered: true
  },

  // ==========================================
  // TOPIC 2: AGGREGATIONS & GROUP BY (11-20)
  // ==========================================
  {
    id: 11,
    topic: "Aggregations & GROUP BY",
    difficulty: "Easy",
    title: "Employee headcount",
    scenario: "hr",
    description: "Count the total number of employees in the company. Return it under the column name `total_employees`.",
    solutionSql: "SELECT COUNT(*) AS total_employees FROM employees;",
    ordered: false
  },
  {
    id: 12,
    topic: "Aggregations & GROUP BY",
    difficulty: "Easy",
    title: "Salary Range Metrics",
    scenario: "hr",
    description: "Calculate the minimum, maximum, and average salary of all employees. Column names should be `min_salary`, `max_salary`, and `avg_salary`.",
    solutionSql: "SELECT MIN(salary) AS min_salary, MAX(salary) AS max_salary, AVG(salary) AS avg_salary FROM employees;",
    ordered: false
  },
  {
    id: 13,
    topic: "Aggregations & GROUP BY",
    difficulty: "Easy",
    title: "Total Completed Sales",
    scenario: "ecommerce",
    description: "Retrieve the total sum of `total_amount` for orders that have a status of 'Completed'. Label this column `total_sales`.",
    solutionSql: "SELECT SUM(total_amount) AS total_sales FROM orders WHERE status = 'Completed';",
    ordered: false
  },
  {
    id: 14,
    topic: "Aggregations & GROUP BY",
    difficulty: "Medium",
    title: "Department Salary averages",
    scenario: "hr",
    description: "Write a query to display the `department_id` and the average salary for each department. Label the average column `average_salary` and sort the output descending by `average_salary`.",
    solutionSql: "SELECT department_id, AVG(salary) AS average_salary FROM employees WHERE department_id IS NOT NULL GROUP BY department_id ORDER BY average_salary DESC;",
    ordered: true
  },
  {
    id: 15,
    topic: "Aggregations & GROUP BY",
    difficulty: "Medium",
    title: "Large IT Teams Filter",
    scenario: "hr",
    description: "Find all managers (by `manager_id`) who supervise more than 2 employees. Return `manager_id` and the count of employees they supervise as `employee_count`. Exclude NULL manager_ids.",
    solutionSql: "SELECT manager_id, COUNT(*) AS employee_count FROM employees WHERE manager_id IS NOT NULL GROUP BY manager_id HAVING COUNT(*) > 2;",
    ordered: false
  },
  {
    id: 16,
    topic: "Aggregations & GROUP BY",
    difficulty: "Medium",
    title: "Sales Volumetrics",
    scenario: "ecommerce",
    description: "Find the total quantity of products sold for each `product_id`. Return `product_id` and `total_quantity` (sum of quantity from order_items). Only show product IDs where the total quantity is greater than 1.",
    solutionSql: "SELECT product_id, SUM(quantity) AS total_quantity FROM order_items GROUP BY product_id HAVING SUM(quantity) > 1;",
    ordered: false
  },
  {
    id: 17,
    topic: "Aggregations & GROUP BY",
    difficulty: "Medium",
    title: "High Ticket Order Aggregations",
    scenario: "ecommerce",
    description: "Find the average order total (`total_amount`) for each customer. Return `customer_id` and the average order amount as `avg_order_amount`. Only include customers who have placed at least 2 orders.",
    solutionSql: "SELECT customer_id, AVG(total_amount) AS avg_order_amount FROM orders GROUP BY customer_id HAVING COUNT(order_id) >= 2;",
    ordered: false
  },
  {
    id: 18,
    topic: "Aggregations & GROUP BY",
    difficulty: "Hard",
    title: "City Revenue Analytics",
    scenario: "ecommerce",
    description: "Calculate the total revenue generated by customers from each city. Only include orders that are NOT 'Cancelled'. Return the customer `city` and `total_revenue`. Only show cities with total revenue exceeding $500, ordered by revenue descending.",
    solutionSql: "SELECT c.city, SUM(o.total_amount) AS total_revenue FROM orders o JOIN customers c ON o.customer_id = c.customer_id WHERE o.status != 'Cancelled' GROUP BY c.city HAVING SUM(o.total_amount) > 500 ORDER BY total_revenue DESC;",
    ordered: true
  },
  {
    id: 19,
    topic: "Aggregations & GROUP BY",
    difficulty: "Hard",
    title: "Average Page Engagement",
    scenario: "analytics",
    description: "Find the average duration spent on page views for each page path, but only for page paths viewed by at least 2 distinct users. Return `page_path` and `average_duration` (rounded to nearest integer), sorted descending by `average_duration`.",
    solutionSql: "SELECT page_path, ROUND(AVG(duration_seconds)) AS average_duration FROM page_views GROUP BY page_path HAVING COUNT(DISTINCT user_id) >= 2 ORDER BY average_duration DESC;",
    ordered: true
  },
  {
    id: 20,
    topic: "Aggregations & GROUP BY",
    difficulty: "Hard",
    title: "Salary Range Spread",
    scenario: "hr",
    description: "Find the departments where the difference between the maximum salary and the minimum salary is greater than $5,000. Return `department_id` and the salary spread as `salary_spread`. Exclude departments with NULL ids.",
    solutionSql: "SELECT department_id, (MAX(salary) - MIN(salary)) AS salary_spread FROM employees WHERE department_id IS NOT NULL GROUP BY department_id HAVING (MAX(salary) - MIN(salary)) > 5000;",
    ordered: false
  },

  // ==========================================
  // TOPIC 3: JOINS & MULTI-TABLE QUERYING (21-30)
  // ==========================================
  {
    id: 21,
    topic: "Joins & Multi-table Querying",
    difficulty: "Easy",
    title: "Employee Departments Directory",
    scenario: "hr",
    description: "Write a query to display the `first_name`, `last_name`, and corresponding `department_name` for all employees.",
    solutionSql: "SELECT e.first_name, e.last_name, d.department_name FROM employees e JOIN departments d ON e.department_id = d.department_id;",
    ordered: false
  },
  {
    id: 22,
    topic: "Joins & Multi-table Querying",
    difficulty: "Easy",
    title: "Orders Customer Names",
    scenario: "ecommerce",
    description: "Retrieve all orders along with the customer details. Output the `order_id`, customer's `first_name`, `last_name`, and `total_amount`.",
    solutionSql: "SELECT o.order_id, c.first_name, c.last_name, o.total_amount FROM orders o JOIN customers c ON o.customer_id = c.customer_id;",
    ordered: false
  },
  {
    id: 23,
    topic: "Joins & Multi-table Querying",
    difficulty: "Easy",
    title: "Detailed Order Items",
    scenario: "ecommerce",
    description: "List the items for all orders. Show `order_id`, `product_name`, `quantity`, and the purchase `unit_price`.",
    solutionSql: "SELECT oi.order_id, p.product_name, oi.quantity, oi.unit_price FROM order_items oi JOIN products p ON oi.product_id = p.product_id;",
    ordered: false
  },
  {
    id: 24,
    topic: "Joins & Multi-table Querying",
    difficulty: "Medium",
    title: "Employees and Managers",
    scenario: "hr",
    description: "Retrieve each employee's full name alongside their manager's full name. Output the employee's name as `employee_name` (e.g. first_name and last_name concatenated with a space) and manager's name as `manager_name`. Exclude the CEO (who has no manager). Hint: In MySQL, you can use `CONCAT(first_name, ' ', last_name)` for concatenation.",
    solutionSql: "SELECT CONCAT(e.first_name, ' ', e.last_name) AS employee_name, CONCAT(m.first_name, ' ', m.last_name) AS manager_name FROM employees e JOIN employees m ON e.manager_id = m.employee_id;",
    ordered: false
  },
  {
    id: 25,
    topic: "Joins & Multi-table Querying",
    difficulty: "Medium",
    title: "Customers With Zero Orders",
    scenario: "ecommerce",
    description: "Find all customers who have never placed an order. Return their `customer_id`, `first_name`, and `last_name`.",
    solutionSql: "SELECT c.customer_id, c.first_name, c.last_name FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL;",
    ordered: false
  },
  {
    id: 26,
    topic: "Joins & Multi-table Querying",
    difficulty: "Medium",
    title: "Department Size Including Empty",
    scenario: "hr",
    description: "Retrieve all departments and the count of employees working in each. Display `department_name` and `employee_count`. Make sure departments with no employees are included in the result with a count of 0.",
    solutionSql: "SELECT d.department_name, COUNT(e.employee_id) AS employee_count FROM departments d LEFT JOIN employees e ON d.department_id = e.department_id GROUP BY d.department_id, d.department_name;",
    ordered: false
  },
  {
    id: 27,
    topic: "Joins & Multi-table Querying",
    difficulty: "Medium",
    title: "Cross-Join Product Pairs",
    scenario: "ecommerce",
    description: "For auditing, generate a matrix of all products against all other products in the same category where the first product's ID is less than the second. Output `category`, product 1 name as `product_1`, and product 2 name as `product_2`.",
    solutionSql: "SELECT p1.category, p1.product_name AS product_1, p2.product_name AS product_2 FROM products p1 JOIN products p2 ON p1.category = p2.category AND p1.product_id < p2.product_id;",
    ordered: false
  },
  {
    id: 28,
    topic: "Joins & Multi-table Querying",
    difficulty: "Hard",
    title: "Customer Return Details",
    scenario: "ecommerce",
    description: "Find the details of all returned products. Return the customer's `first_name`, `last_name`, `product_name`, the return `reason`, and `refund_amount`.",
    solutionSql: "SELECT c.first_name, c.last_name, p.product_name, r.reason, r.refund_amount FROM returns r JOIN order_items oi ON r.order_item_id = oi.order_item_id JOIN orders o ON oi.order_id = o.order_id JOIN customers c ON o.customer_id = c.customer_id JOIN products p ON oi.product_id = p.product_id;",
    ordered: false
  },
  {
    id: 29,
    topic: "Joins & Multi-table Querying",
    difficulty: "Hard",
    title: "Employees Earning More Than Manager",
    scenario: "hr",
    description: "Write a query to find employees who earn more than their direct managers. Return employee's name as `employee_name`, their salary as `employee_salary`, their manager's name as `manager_name`, and manager's salary as `manager_salary`. Hint: Use `CONCAT(first_name, ' ', last_name)` to combine the names in MySQL.",
    solutionSql: "SELECT CONCAT(e.first_name, ' ', e.last_name) AS employee_name, e.salary AS employee_salary, CONCAT(m.first_name, ' ', m.last_name) AS manager_name, m.salary AS manager_salary FROM employees e JOIN employees m ON e.manager_id = m.employee_id WHERE e.salary > m.salary;",
    ordered: false
  },
  {
    id: 30,
    topic: "Joins & Multi-table Querying",
    difficulty: "Hard",
    title: "Multi-layered Activity Report",
    scenario: "analytics",
    description: "Generate a detailed event log. For each event, retrieve the user's `username`, their `country`, the `event_type`, the page path where the view was recorded closest in time *before* the event (match `page_views.view_timestamp <= events.event_timestamp` for the same user, and select the latest page view). Return `username`, `event_type`, and `last_visited_page`.",
    solutionSql: "SELECT u.username, e.event_type, (SELECT pv.page_path FROM page_views pv WHERE pv.user_id = e.user_id AND pv.view_timestamp <= e.event_timestamp ORDER BY pv.view_timestamp DESC LIMIT 1) AS last_visited_page FROM events e JOIN users u ON e.user_id = u.user_id;",
    ordered: false
  },

  // ==========================================
  // TOPIC 4: SUBQUERIES & NESTED QUERIES (31-40)
  // ==========================================
  {
    id: 31,
    topic: "Subqueries & Nested Queries",
    difficulty: "Easy",
    title: "Earners Above Company Average",
    scenario: "hr",
    description: "Find the `first_name`, `last_name`, and `salary` of employees who earn more than the overall average salary of the entire company.",
    solutionSql: "SELECT first_name, last_name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);",
    ordered: false
  },
  {
    id: 32,
    topic: "Subqueries & Nested Queries",
    difficulty: "Easy",
    title: "High Spenders ID",
    scenario: "ecommerce",
    description: "Retrieve the `customer_id`, `first_name`, and `last_name` of customers who have placed at least one order with a total amount greater than $1,000 using an `IN` subquery.",
    solutionSql: "SELECT customer_id, first_name, last_name FROM customers WHERE customer_id IN (SELECT customer_id FROM orders WHERE total_amount > 1000);",
    ordered: false
  },
  {
    id: 33,
    topic: "Subqueries & Nested Queries",
    difficulty: "Easy",
    title: "Active Departments Subquery",
    scenario: "hr",
    description: "Find the `department_name` of departments that have at least one employee using the `EXISTS` operator.",
    solutionSql: "SELECT department_name FROM departments d WHERE EXISTS (SELECT 1 FROM employees e WHERE e.department_id = d.department_id);",
    ordered: false
  },
  {
    id: 34,
    topic: "Subqueries & Nested Queries",
    difficulty: "Medium",
    title: "Second Highest Salary",
    scenario: "hr",
    description: "Write a query to find the second highest salary among all employees, without using window functions (e.g. using a subquery and `MAX` or `LIMIT`). Return as `second_highest_salary`.",
    solutionSql: "SELECT MAX(salary) AS second_highest_salary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
    ordered: false
  },
  {
    id: 35,
    topic: "Subqueries & Nested Queries",
    difficulty: "Medium",
    title: "Above Average Department Earners",
    scenario: "hr",
    description: "Find all employees who earn more than the average salary of their own department. Return their `first_name`, `last_name`, `salary`, and `department_id`.",
    solutionSql: "SELECT first_name, last_name, salary, department_id FROM employees e WHERE salary > (SELECT AVG(salary) FROM employees WHERE department_id = e.department_id);",
    ordered: false
  },
  {
    id: 36,
    topic: "Subqueries & Nested Queries",
    difficulty: "Medium",
    title: "Category Costlier Products",
    scenario: "ecommerce",
    description: "Find products whose price is greater than the average price of products in their same category. Return `product_name`, `category`, and `price`.",
    solutionSql: "SELECT product_name, category, price FROM products p WHERE price > (SELECT AVG(price) FROM products WHERE category = p.category);",
    ordered: false
  },
  {
    id: 37,
    topic: "Subqueries & Nested Queries",
    difficulty: "Hard",
    title: "Third Highest Salary Subquery",
    scenario: "hr",
    description: "Find the third highest employee salary using nested subqueries (no window functions). Label the result `third_highest_salary`.",
    solutionSql: "SELECT MAX(salary) AS third_highest_salary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees));",
    ordered: false
  },
  {
    id: 38,
    topic: "Subqueries & Nested Queries",
    difficulty: "Hard",
    title: "Same Day Buyers",
    scenario: "ecommerce",
    description: "Find customers who placed an order on the exact same day they signed up. Return `customer_id`, `first_name`, `last_name`, and the match date as `signup_and_order_date`.",
    solutionSql: "SELECT customer_id, first_name, last_name, signup_date AS signup_and_order_date FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.order_date = c.signup_date);",
    ordered: false
  },
  {
    id: 39,
    topic: "Subqueries & Nested Queries",
    difficulty: "Hard",
    title: "Highest Budget Department",
    scenario: "hr",
    description: "Find the department with the largest total salary expenditure. Return `department_name` and `total_salary`. Use a nested subquery in the `FROM` or `HAVING` clause.",
    solutionSql: "SELECT d.department_name, SUM(e.salary) AS total_salary FROM employees e JOIN departments d ON e.department_id = d.department_id GROUP BY d.department_name HAVING SUM(e.salary) = (SELECT MAX(dept_sum) FROM (SELECT SUM(salary) AS dept_sum FROM employees GROUP BY department_id));",
    ordered: false
  },
  {
    id: 40,
    topic: "Subqueries & Nested Queries",
    difficulty: "Hard",
    title: "Relational Division Challenge",
    scenario: "ecommerce",
    description: "Find customers who have purchased every single product in the 'Home & Kitchen' category. Return `customer_id`, `first_name`, and `last_name`.",
    solutionSql: "SELECT customer_id, first_name, last_name FROM customers c WHERE NOT EXISTS (SELECT product_id FROM products WHERE category = 'Home & Kitchen' EXCEPT SELECT oi.product_id FROM orders o JOIN order_items oi ON o.order_id = oi.order_id WHERE o.customer_id = c.customer_id);",
    ordered: false
  },

  // ==========================================
  // TOPIC 5: COMMON TABLE EXPRESSIONS (CTEs) (41-50)
  // ==========================================
  {
    id: 41,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Easy",
    title: "Simple CTE Filtering",
    scenario: "hr",
    description: "Use a CTE named `HighEarners` to find all employees with a salary greater than $12,000, then select `first_name`, `last_name`, and `salary` from that CTE.",
    solutionSql: "WITH HighEarners AS (SELECT * FROM employees WHERE salary > 12000) SELECT first_name, last_name, salary FROM HighEarners;",
    ordered: false
  },
  {
    id: 42,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Easy",
    title: "Average Salary CTE",
    scenario: "hr",
    description: "Create a CTE that calculates the average salary of the entire company, and then select all employees who earn less than that average (showing `first_name`, `last_name`, and `salary`).",
    solutionSql: "WITH AvgSalary AS (SELECT AVG(salary) AS company_avg FROM employees) SELECT first_name, last_name, salary FROM employees, AvgSalary WHERE salary < company_avg;",
    ordered: false
  },
  {
    id: 43,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Easy",
    title: "Category Averages Join",
    scenario: "ecommerce",
    description: "Define a CTE called `CategoryAvg` containing the average product price per category. Then join the `products` table to the CTE to find products priced below their category average. Return `product_name`, `category`, and `price`.",
    solutionSql: "WITH CategoryAvg AS (SELECT category, AVG(price) AS avg_price FROM products GROUP BY category) SELECT p.product_name, p.category, p.price FROM products p JOIN CategoryAvg ca ON p.category = ca.category WHERE p.price < ca.avg_price;",
    ordered: false
  },
  {
    id: 44,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Medium",
    title: "Sequential CTE Aggregates",
    scenario: "ecommerce",
    description: "Write a query utilizing two CTEs. First CTE: calculate total purchases (`total_spent`) for each customer. Second CTE: find the average of those total purchases. Finally, select the `customer_id` and `total_spent` for customers who spent more than the average.",
    solutionSql: "WITH CustomerSpend AS (SELECT customer_id, SUM(total_amount) AS total_spent FROM orders GROUP BY customer_id), AverageSpend AS (SELECT AVG(total_spent) AS overall_avg FROM CustomerSpend) SELECT customer_id, total_spent FROM CustomerSpend, AverageSpend WHERE total_spent > overall_avg;",
    ordered: false
  },
  {
    id: 45,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Medium",
    title: "Top Earner per Department CTE",
    scenario: "hr",
    description: "Use a CTE to find the maximum salary for each department. Then join this CTE with the `employees` table to find the employee details who earn that max salary. Return `department_id`, `first_name`, `last_name`, and `salary`.",
    solutionSql: "WITH MaxSalaries AS (SELECT department_id, MAX(salary) AS max_sal FROM employees GROUP BY department_id) SELECT e.department_id, e.first_name, e.last_name, e.salary FROM employees e JOIN MaxSalaries ms ON e.department_id = ms.department_id AND e.salary = ms.max_sal;",
    ordered: false
  },
  {
    id: 46,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Medium",
    title: "Customer Tiers Analysis",
    scenario: "ecommerce",
    description: "Create a CTE named `CustomerTotals` that calculates the total amount spent by each customer. Then write a query selecting the customer details and categorizing them as 'VIP' if they spent > $1,000, and 'Regular' otherwise. Return `customer_id`, `total_spent`, and `tier`.",
    solutionSql: "WITH CustomerTotals AS (SELECT customer_id, SUM(total_amount) AS total_spent FROM orders GROUP BY customer_id) SELECT c.customer_id, ct.total_spent, CASE WHEN ct.total_spent > 1000 THEN 'VIP' ELSE 'Regular' END AS tier FROM customers c JOIN CustomerTotals ct ON c.customer_id = ct.customer_id;",
    ordered: false
  },
  {
    id: 47,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Hard",
    title: "Recursive Numbers Generator",
    scenario: "hr",
    description: "Write a recursive CTE named `NumberGen` to generate a sequence of numbers from 1 to 10. The output column must be named `num`.",
    solutionSql: "WITH RECURSIVE NumberGen AS (SELECT 1 AS num UNION ALL SELECT num + 1 FROM NumberGen WHERE num < 10) SELECT num FROM NumberGen;",
    ordered: true
  },
  {
    id: 48,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Hard",
    title: "Organizational Hierarchy Level",
    scenario: "hr",
    description: "Use a recursive CTE named `EmpHierarchy` to trace the reporting line from the CEO (Steven King, employee_id = 100) downwards. For each employee, output their `employee_id`, `first_name`, `last_name`, `manager_id`, and their hierarchy `level` (1 for the CEO, 2 for their direct reports, 3 for theirs, and so on).",
    solutionSql: "WITH RECURSIVE EmpHierarchy AS (SELECT employee_id, first_name, last_name, manager_id, 1 AS level FROM employees WHERE employee_id = 100 UNION ALL SELECT e.employee_id, e.first_name, e.last_name, e.manager_id, h.level + 1 FROM employees e JOIN EmpHierarchy h ON e.manager_id = h.employee_id) SELECT employee_id, first_name, last_name, manager_id, level FROM EmpHierarchy;",
    ordered: false
  },
  {
    id: 49,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Hard",
    title: "Sales Growth Cohorts",
    scenario: "ecommerce",
    description: "Using CTEs, calculate the total sales for the month of '2025-01' and '2025-03' respectively. Then, in the main query, calculate the percentage growth between the two periods. Return `sales_jan`, `sales_mar`, and `growth_pct` (formula: `(sales_mar - sales_jan) * 100.0 / sales_jan`).",
    solutionSql: "WITH JanSales AS (SELECT SUM(total_amount) AS sales_jan FROM orders WHERE order_date LIKE '2025-01-%'), MarSales AS (SELECT SUM(total_amount) AS sales_mar FROM orders WHERE order_date LIKE '2025-03-%') SELECT sales_jan, sales_mar, ((sales_mar - sales_jan) * 100.0 / sales_jan) AS growth_pct FROM JanSales CROSS JOIN MarSales;",
    ordered: false
  },
  {
    id: 50,
    topic: "Common Table Expressions (CTEs)",
    difficulty: "Hard",
    title: "Active Logins Path CTE",
    scenario: "analytics",
    description: "Create a CTE to count the number of successful logins per user. Write a second CTE to get the count of total page views per user. Join both CTEs with the `users` table to display `username`, `login_count`, and `view_count`, filling in 0 for any NULL counts. Sort by `view_count` descending.",
    solutionSql: "WITH LoginCounts AS (SELECT user_id, COUNT(*) AS login_count FROM logins WHERE success = 1 GROUP BY user_id), ViewCounts AS (SELECT user_id, COUNT(*) AS view_count FROM page_views GROUP BY user_id) SELECT u.username, COALESCE(l.login_count, 0) AS login_count, COALESCE(v.view_count, 0) AS view_count FROM users u LEFT JOIN LoginCounts l ON u.user_id = l.user_id LEFT JOIN ViewCounts v ON u.user_id = v.user_id ORDER BY view_count DESC;",
    ordered: true
  },

  // ==========================================
  // TOPIC 6: WINDOW FUNCTIONS (51-60)
  // ==========================================
  {
    id: 51,
    topic: "Window Functions",
    difficulty: "Easy",
    title: "Employee Row Numbers",
    scenario: "hr",
    description: "Assign a unique row number to each employee ordered by their `salary` descending. Return `first_name`, `last_name`, `salary`, and the row number as `row_num`.",
    solutionSql: "SELECT first_name, last_name, salary, ROW_NUMBER() OVER (ORDER BY salary DESC) AS row_num FROM employees;",
    ordered: true
  },
  {
    id: 52,
    topic: "Window Functions",
    difficulty: "Easy",
    title: "Global Salary Rank",
    scenario: "hr",
    description: "Rank all employees based on their salary, from highest to lowest. If salaries are identical, they should receive the same rank. Return `first_name`, `last_name`, `salary`, and their rank as `salary_rank`.",
    solutionSql: "SELECT first_name, last_name, salary, RANK() OVER (ORDER BY salary DESC) AS salary_rank FROM employees;",
    ordered: true
  },
  {
    id: 53,
    topic: "Window Functions",
    difficulty: "Easy",
    title: "Running Order Totals",
    scenario: "ecommerce",
    description: "Retrieve all orders placed in 2025. Calculate the cumulative running total of the order amounts ordered by `order_date` ascending. Return `order_id`, `order_date`, `total_amount`, and `running_total`.",
    solutionSql: "SELECT order_id, order_date, total_amount, SUM(total_amount) OVER (ORDER BY order_date ASC) AS running_total FROM orders;",
    ordered: true
  },
  {
    id: 54,
    topic: "Window Functions",
    difficulty: "Medium",
    title: "Department Salary Rank",
    scenario: "hr",
    description: "Assign a rank to each employee within their own department, based on their salary in descending order. Use `DENSE_RANK()`. Return `department_id`, `first_name`, `last_name`, `salary`, and `dept_salary_rank`.",
    solutionSql: "SELECT department_id, first_name, last_name, salary, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS dept_salary_rank FROM employees WHERE department_id IS NOT NULL;",
    ordered: false
  },
  {
    id: 55,
    topic: "Window Functions",
    difficulty: "Medium",
    title: "Previous and Next Salaries",
    scenario: "hr",
    description: "Retrieve employee list with their salary, the salary of the employee with the next lower salary (`LAG` by salary ASC), and the employee with the next higher salary (`LEAD` by salary ASC). Return `first_name`, `last_name`, `salary`, `prev_salary`, and `next_salary`.",
    solutionSql: "SELECT first_name, last_name, salary, LAG(salary) OVER (ORDER BY salary ASC) AS prev_salary, LEAD(salary) OVER (ORDER BY salary ASC) AS next_salary FROM employees;",
    ordered: true
  },
  {
    id: 56,
    topic: "Window Functions",
    difficulty: "Medium",
    title: "Running Average Page Duration",
    scenario: "analytics",
    description: "Calculate the running average page view duration (`duration_seconds`) for John Doe (user_id = 1), ordered by the `view_timestamp` ascending. Return `page_path`, `view_timestamp`, `duration_seconds`, and the running average as `running_avg_duration`.",
    solutionSql: "SELECT page_path, view_timestamp, duration_seconds, AVG(duration_seconds) OVER (ORDER BY view_timestamp ASC) AS running_avg_duration FROM page_views WHERE user_id = 1;",
    ordered: true
  },
  {
    id: 57,
    topic: "Window Functions",
    difficulty: "Hard",
    title: "Top 2 Earners per Department",
    scenario: "hr",
    description: "Find the top 2 highest paid employees in each department. Use a window ranking function inside a subquery or CTE. Return `department_id`, `first_name`, `last_name`, `salary`, and `rank`.",
    solutionSql: "WITH RankedEmployees AS (SELECT department_id, first_name, last_name, salary, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rank FROM employees) SELECT department_id, first_name, last_name, salary, rank FROM RankedEmployees WHERE rank <= 2 AND department_id IS NOT NULL;",
    ordered: false
  },
  {
    id: 58,
    topic: "Window Functions",
    difficulty: "Hard",
    title: "Delta from Average Salary",
    scenario: "hr",
    description: "Calculate the difference between each employee's salary and the average salary of their department. Return `department_id`, `first_name`, `last_name`, `salary`, the department average as `dept_avg_salary`, and the difference as `salary_difference`.",
    solutionSql: "SELECT department_id, first_name, last_name, salary, AVG(salary) OVER (PARTITION BY department_id) AS dept_avg_salary, (salary - AVG(salary) OVER (PARTITION BY department_id)) AS salary_difference FROM employees WHERE department_id IS NOT NULL;",
    ordered: false
  },
  {
    id: 59,
    topic: "Window Functions",
    difficulty: "Hard",
    title: "Customer Transaction Sequence",
    scenario: "finance",
    description: "For each account, list transactions with their sequence numbers based on transaction timestamp ascending, along with a column showing the amount of the transaction immediately preceding it (using `LAG`). Return `account_id`, `transaction_timestamp`, `amount`, transaction sequence number as `tx_sequence`, and the preceding transaction amount as `prev_tx_amount`.",
    solutionSql: "SELECT account_id, transaction_timestamp, amount, ROW_NUMBER() OVER (PARTITION BY account_id ORDER BY transaction_timestamp ASC) AS tx_sequence, LAG(amount) OVER (PARTITION BY account_id ORDER BY transaction_timestamp ASC) AS prev_tx_amount FROM transactions;",
    ordered: false
  },
  {
    id: 60,
    topic: "Window Functions",
    difficulty: "Hard",
    title: "Cumulative Account Balance History",
    scenario: "finance",
    description: "Reconstruct the balance history for account 10001 over time. Calculate the cumulative sum of transactions, adding deposit amounts and subtracting withdraw amounts. Note: You should handle deposit/withdraw conditional sign changes in the running sum. Return `transaction_timestamp`, `transaction_type`, `amount`, and `running_balance`.",
    solutionSql: "SELECT transaction_timestamp, transaction_type, amount, SUM(CASE WHEN transaction_type = 'Deposit' THEN amount ELSE -amount END) OVER (ORDER BY transaction_timestamp ASC) AS running_balance FROM transactions WHERE account_id = 10001;",
    ordered: true
  },

  // ==========================================
  // TOPIC 7: CASE WHEN & CONDITIONAL LOGIC (61-70)
  // ==========================================
  {
    id: 61,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Easy",
    title: "Price Tier Categorization",
    scenario: "ecommerce",
    description: "Categorize all products into price tiers. If price is $500 or more, classify as 'Premium'. If between $100 and $499.99, classify as 'Mid-Range'. Otherwise, classify as 'Budget'. Return `product_name`, `price`, and `price_tier`.",
    solutionSql: "SELECT product_name, price, CASE WHEN price >= 500 THEN 'Premium' WHEN price BETWEEN 100 AND 499.99 THEN 'Mid-Range' ELSE 'Budget' END AS price_tier FROM products;",
    ordered: false
  },
  {
    id: 62,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Easy",
    title: "Order Fulfillment Status Mapping",
    scenario: "ecommerce",
    description: "Map order status codes to descriptions: 'Shipped' or 'Completed' -> 'Fulfilled', 'Pending' -> 'Awaiting Action', 'Cancelled' -> 'Inactive'. Return `order_id`, original `status`, and `fulfillment_status`.",
    solutionSql: "SELECT order_id, status, CASE WHEN status IN ('Shipped', 'Completed') THEN 'Fulfilled' WHEN status = 'Pending' THEN 'Awaiting Action' ELSE 'Inactive' END AS fulfillment_status FROM orders;",
    ordered: false
  },
  {
    id: 63,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Easy",
    title: "Conditional Bonus Rates",
    scenario: "hr",
    description: "Compute a hypothetical bonus for employees. If department_id = 60 (IT), the bonus rate is 15% of salary. If department_id = 30 (Sales), it is 10%. Otherwise, it is 5%. Return `first_name`, `last_name`, `salary`, and `bonus_amount`.",
    solutionSql: "SELECT first_name, last_name, salary, CASE WHEN department_id = 60 THEN salary * 0.15 WHEN department_id = 30 THEN salary * 0.10 ELSE salary * 0.05 END AS bonus_amount FROM employees;",
    ordered: false
  },
  {
    id: 64,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Medium",
    title: "Sales Pivot by Status",
    scenario: "ecommerce",
    description: "Write a query to count the number of orders in each status for each customer. Pivot the counts using conditional aggregations. Return columns `customer_id`, `shipped_count`, `completed_count`, `cancelled_count`, and `pending_count`.",
    solutionSql: "SELECT customer_id, SUM(CASE WHEN status = 'Shipped' THEN 1 ELSE 0 END) AS shipped_count, SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) AS completed_count, SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled_count, SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) AS pending_count FROM orders GROUP BY customer_id;",
    ordered: false
  },
  {
    id: 65,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Medium",
    title: "Conditional Salary Increments",
    scenario: "hr",
    description: "Determine the new proposed salaries based on hire dates. If hired before '2019-01-01', increase salary by 10%. If hired between '2019-01-01' and '2020-12-31', increase by 5%. Otherwise, keep original salary. Return `first_name`, `last_name`, `hire_date`, `salary` as `original_salary`, and `new_salary`.",
    solutionSql: "SELECT first_name, last_name, hire_date, salary AS original_salary, CASE WHEN hire_date < '2019-01-01' THEN salary * 1.10 WHEN hire_date BETWEEN '2019-01-01' AND '2020-12-31' THEN salary * 1.05 ELSE salary END AS new_salary FROM employees;",
    ordered: false
  },
  {
    id: 66,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Medium",
    title: "Device Signup Metrics",
    scenario: "analytics",
    description: "Determine user device preference ratios. Count how many users registered per country, separating 'Mobile' registrations from 'Non-Mobile' (Tablet + Desktop) registrations. Return `country`, `mobile_registrations`, and `non_mobile_registrations`.",
    solutionSql: "SELECT country, SUM(CASE WHEN device = 'Mobile' THEN 1 ELSE 0 END) AS mobile_registrations, SUM(CASE WHEN device IN ('Tablet', 'Desktop') THEN 1 ELSE 0 END) AS non_mobile_registrations FROM users GROUP BY country;",
    ordered: false
  },
  {
    id: 67,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Hard",
    title: "Pivot Category Order Count",
    scenario: "ecommerce",
    description: "Pivot total order item quantities by product category. Summarize quantities for 'Electronics' as `electronics_qty` and 'Apparel' as `apparel_qty`. Return `order_id` and the summed values. (Only display orders containing items).",
    solutionSql: "SELECT oi.order_id, SUM(CASE WHEN p.category = 'Electronics' THEN oi.quantity ELSE 0 END) AS electronics_qty, SUM(CASE WHEN p.category = 'Apparel' THEN oi.quantity ELSE 0 END) AS apparel_qty FROM order_items oi JOIN products p ON oi.product_id = p.product_id GROUP BY oi.order_id;",
    ordered: false
  },
  {
    id: 68,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Hard",
    title: "Tiered Commission Calculations",
    scenario: "hr",
    description: "Calculate commissions for sales reps (job_id = 'SA_REP'). Commission is calculated based on salary thresholds: 12% on salary up to $2,600, 15% on any amount exceeding $2,600. For non-sales reps, commission is 0. Return `first_name`, `last_name`, `salary`, and `commission_amount`.",
    solutionSql: "SELECT first_name, last_name, salary, CASE WHEN job_id = 'SA_REP' THEN CASE WHEN salary <= 2600 THEN salary * 0.12 ELSE (2600 * 0.12) + ((salary - 2600) * 0.15) END ELSE 0.00 END AS commission_amount FROM employees;",
    ordered: false
  },
  {
    id: 69,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Hard",
    title: "Web Analytics Engagement Tiers",
    scenario: "analytics",
    description: "Classify page view duration into engagement levels: duration > 120 secs -> 'High', duration between 30 and 120 secs -> 'Medium', duration < 30 secs -> 'Low'. Group the results by `page_path` and count views in each tier. Return `page_path`, `high_engagement_views`, `med_engagement_views`, and `low_engagement_views`.",
    solutionSql: "SELECT page_path, SUM(CASE WHEN duration_seconds > 120 THEN 1 ELSE 0 END) AS high_engagement_views, SUM(CASE WHEN duration_seconds BETWEEN 30 AND 120 THEN 1 ELSE 0 END) AS med_engagement_views, SUM(CASE WHEN duration_seconds < 30 THEN 1 ELSE 0 END) AS low_engagement_views FROM page_views GROUP BY page_path;",
    ordered: false
  },
  {
    id: 70,
    topic: "CASE WHEN & Conditional Logic",
    difficulty: "Hard",
    title: "Transaction Risk Profiler",
    scenario: "finance",
    description: "Write a query to evaluate transaction risk. Classify transaction risk as 'Critical' if withdrawal amount is > $1,000 and the account balance drops below $200. Classify as 'High' if withdrawal amount > $1,000 and balance is >= $200. Classify as 'Medium' if withdrawal is between $100 and $1,000. All deposits and other withdrawals are 'Low'. Return `transaction_id`, `account_id`, `transaction_type`, `amount`, and `risk_profile`.",
    solutionSql: "SELECT t.transaction_id, t.account_id, t.transaction_type, t.amount, CASE WHEN t.transaction_type = 'Withdraw' AND t.amount > 1000 AND a.balance < 200 THEN 'Critical' WHEN t.transaction_type = 'Withdraw' AND t.amount > 1000 AND a.balance >= 200 THEN 'High' WHEN t.transaction_type = 'Withdraw' AND t.amount BETWEEN 100 AND 1000 THEN 'Medium' ELSE 'Low' END AS risk_profile FROM transactions t JOIN accounts a ON t.account_id = a.account_id;",
    ordered: false
  },

  // ==========================================
  // TOPIC 8: STRING & TEXT MANIPULATION (71-78)
  // ==========================================
  {
    id: 71,
    topic: "String & Text Manipulation",
    difficulty: "Easy",
    title: "Full Name Concatenation",
    scenario: "hr",
    description: "Concatenate employee first names and last names into a single column named `full_name`, separated by a space. Return the column along with their `email`. Hint: Use `CONCAT()` in MySQL.",
    solutionSql: "SELECT CONCAT(first_name, ' ', last_name) AS full_name, email FROM employees;",
    ordered: false
  },
  {
    id: 72,
    topic: "String & Text Manipulation",
    difficulty: "Easy",
    title: "Lowercase Email Directory",
    scenario: "hr",
    description: "Convert all employee emails to lowercase. Output employee's name as `employee_name` and the lowercase email as `email_lowercase`. Hint: Use `CONCAT()` for combining names and `LOWER()` for text conversion.",
    solutionSql: "SELECT CONCAT(first_name, ' ', last_name) AS employee_name, LOWER(email) AS email_lowercase FROM employees;",
    ordered: false
  },
  {
    id: 73,
    topic: "String & Text Manipulation",
    difficulty: "Easy",
    title: "Description Length Audit",
    scenario: "ecommerce",
    description: "Calculate the string length of each product name. Return `product_name` and its name length as `name_length`.",
    solutionSql: "SELECT product_name, LENGTH(product_name) AS name_length FROM products;",
    ordered: false
  },
  {
    id: 74,
    topic: "String & Text Manipulation",
    difficulty: "Medium",
    title: "Domain Extraction",
    scenario: "analytics",
    description: "Extract the email domain name from the `email` column in the `users` table. (e.g. for 'john@gmail.com', extract 'gmail.com'). Hint: Use substring-like parsing. In MySQL, you can use `SUBSTR(email, INSTR(email, '@') + 1)` to extract characters after '@'. Return `username` and `email_domain`.",
    solutionSql: "SELECT username, SUBSTR(email, INSTR(email, '@') + 1) AS email_domain FROM users;",
    ordered: false
  },
  {
    id: 75,
    topic: "String & Text Manipulation",
    difficulty: "Medium",
    title: "Masking Customer Emails",
    scenario: "ecommerce",
    description: "Write a query to partially mask customer emails. Output the first 3 characters, followed by '***', and then the domain. E.g., 'alice.smith@email.com' -> 'ali***email.com'. Return `customer_id` and the masked email as `masked_email`. Hint: Combine strings using `CONCAT()` in MySQL.",
    solutionSql: "SELECT customer_id, CONCAT(SUBSTR(email, 1, 3), '***', SUBSTR(email, INSTR(email, '@') + 1)) AS masked_email FROM customers;",
    ordered: false
  },
  {
    id: 76,
    topic: "String & Text Manipulation",
    difficulty: "Medium",
    title: "Standardized Directory Format",
    scenario: "hr",
    description: "Format employee names into a directory standard: `LastName, FirstInitial.` (e.g. 'King, S.'). Return the formatted string as `directory_name`. Hint: Use `CONCAT()` in MySQL.",
    solutionSql: "SELECT CONCAT(last_name, ', ', SUBSTR(first_name, 1, 1), '.') AS directory_name FROM employees;",
    ordered: false
  },
  {
    id: 77,
    topic: "String & Text Manipulation",
    difficulty: "Hard",
    title: "Product Category Cleansing",
    scenario: "ecommerce",
    description: "Construct a query that formats product identifiers. Return the `product_name`, and a code as `product_code` consisting of: first 3 characters of the category in uppercase, a hyphen '-', and the product price rounded to a whole number. E.g. category 'Electronics' and price 999.99 -> 'ELE-1000'. Hint: Use `CONCAT()` and `CAST(... AS SIGNED)` in MySQL.",
    solutionSql: "SELECT product_name, CONCAT(UPPER(SUBSTR(category, 1, 3)), '-', CAST(ROUND(price) AS SIGNED)) AS product_code FROM products;",
    ordered: false
  },
  {
    id: 78,
    topic: "String & Text Manipulation",
    difficulty: "Hard",
    title: "Clean String Substitutions",
    scenario: "social",
    description: "Generate a snippet preview for tweets. If the tweet text is longer than 20 characters, truncate it to 17 characters and append '...'. Otherwise, keep the original text. Return `tweet_id` and the snippet as `tweet_preview`. Hint: Use `CONCAT()` in MySQL to append the dots.",
    solutionSql: "SELECT tweet_id, CASE WHEN LENGTH(tweet_text) > 20 THEN CONCAT(SUBSTR(tweet_text, 1, 17), '...') ELSE tweet_text END AS tweet_preview FROM tweets;",
    ordered: false
  },

  // ==========================================
  // TOPIC 9: DATE & TIME MANIPULATION (79-88)
  // ==========================================
  {
    id: 79,
    topic: "Date & Time Manipulation",
    difficulty: "Easy",
    title: "Order Year and Month Extraction",
    scenario: "ecommerce",
    description: "Extract the year and month from each order's date. Return `order_id`, original `order_date`, the year as `order_year`, and the month (as numeric) as `order_month`. Hint: In MySQL, you can use `YEAR(order_date)` and `MONTH(order_date)`.",
    solutionSql: "SELECT order_id, order_date, YEAR(order_date) AS order_year, MONTH(order_date) AS order_month FROM orders;",
    ordered: false
  },
  {
    id: 80,
    topic: "Date & Time Manipulation",
    difficulty: "Easy",
    title: "Q1 Orders Retrieval",
    scenario: "ecommerce",
    description: "Find all orders placed in the first quarter of the year 2025 (between January 1st and March 31st inclusive). Return `order_id`, `order_date`, and `total_amount`.",
    solutionSql: "SELECT order_id, order_date, total_amount FROM orders WHERE order_date BETWEEN '2025-01-01' AND '2025-03-31';",
    ordered: false
  },
  {
    id: 81,
    topic: "Date & Time Manipulation",
    difficulty: "Easy",
    title: "Tenure Milestones Listing",
    scenario: "hr",
    description: "Find the work anniversary dates for employees. Return `first_name`, `last_name`, `hire_date`, and the exact date of their 5-year work anniversary as `anniversary_5_year`. Hint: In MySQL, you can add years using `DATE_ADD(hire_date, INTERVAL 5 YEAR)`.",
    solutionSql: "SELECT first_name, last_name, hire_date, DATE_ADD(hire_date, INTERVAL 5 YEAR) AS anniversary_5_year FROM employees;",
    ordered: false
  },
  {
    id: 82,
    topic: "Date & Time Manipulation",
    difficulty: "Medium",
    title: "Order Processing Duration",
    scenario: "ecommerce",
    description: "Calculate the processing duration in days for each return. This is the difference in days between the return date and the original order's placement date. Return `return_id`, `order_id`, and `days_to_return`. Hint: Use `DATEDIFF(r.return_date, o.order_date)` in MySQL.",
    solutionSql: "SELECT r.return_id, o.order_id, DATEDIFF(r.return_date, o.order_date) AS days_to_return FROM returns r JOIN order_items oi ON r.order_item_id = oi.order_item_id JOIN orders o ON oi.order_id = o.order_id;",
    ordered: false
  },
  {
    id: 83,
    topic: "Date & Time Manipulation",
    difficulty: "Medium",
    title: "Hiring Trends Analysis",
    scenario: "hr",
    description: "Determine hiring trends by checking how many employees were hired in each day of the week. Return the day of the week (0-6, where 0 is Sunday) as `day_of_week` and the headcount as `hired_count`. Sort by day of week. Hint: In MySQL, `DAYOFWEEK(hire_date) - 1` yields the weekday.",
    solutionSql: "SELECT (DAYOFWEEK(hire_date) - 1) AS day_of_week, COUNT(*) AS hired_count FROM employees GROUP BY day_of_week ORDER BY day_of_week ASC;",
    ordered: true
  },
  {
    id: 84,
    topic: "Date & Time Manipulation",
    difficulty: "Medium",
    title: "Tenure in Months",
    scenario: "hr",
    description: "Calculate the tenure of each employee in months as of '2026-06-01'. Round to the nearest whole integer. Return `first_name`, `last_name`, and `tenure_months`. Formula: Use `TIMESTAMPDIFF(MONTH, hire_date, '2026-06-01')`.",
    solutionSql: "SELECT first_name, last_name, TIMESTAMPDIFF(MONTH, hire_date, '2026-06-01') AS tenure_months FROM employees;",
    ordered: false
  },
  {
    id: 85,
    topic: "Date & Time Manipulation",
    difficulty: "Hard",
    title: "Second Login Within 48 Hours",
    scenario: "analytics",
    description: "Find users who successfully logged in twice within a 48-hour window. Show `user_id` and the two login timestamps as `login_time_1` and `login_time_2` where `login_time_1 < login_time_2` and they are less than or equal to 48 hours apart. Hint: use `TIMESTAMPDIFF(HOUR, l1.login_timestamp, l2.login_timestamp) <= 48`.",
    solutionSql: "SELECT DISTINCT l1.user_id, l1.login_timestamp AS login_time_1, l2.login_timestamp AS login_time_2 FROM logins l1 JOIN logins l2 ON l1.user_id = l2.user_id AND l1.login_id < l2.login_id WHERE l1.success = 1 AND l2.success = 1 AND TIMESTAMPDIFF(HOUR, l1.login_timestamp, l2.login_timestamp) <= 48;",
    ordered: false
  },
  {
    id: 86,
    topic: "Date & Time Manipulation",
    difficulty: "Hard",
    title: "Signup Month Cohorts",
    scenario: "ecommerce",
    description: "Write a query to group customers by their signup cohort (Year-Month, e.g. '2025-04') and find the total spending of customers in each cohort. Return `cohort_month`, `customer_count`, and `total_spent`. Hint: In MySQL, you can format dates using `DATE_FORMAT(signup_date, '%Y-%m')`.",
    solutionSql: "WITH Cohorts AS (SELECT customer_id, DATE_FORMAT(signup_date, '%Y-%m') AS cohort_month FROM customers) SELECT c.cohort_month, COUNT(DISTINCT c.customer_id) AS customer_count, COALESCE(SUM(o.total_amount), 0.00) AS total_spent FROM Cohorts c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.cohort_month;",
    ordered: false
  },
  {
    id: 87,
    topic: "Date & Time Manipulation",
    difficulty: "Hard",
    title: "Mid-Month Registrations Review",
    scenario: "analytics",
    description: "Find users who signed up in the middle of any month (day of month between 10 and 20 inclusive). Return their `user_id`, `username`, and `signup_date`, sorted by `signup_date` ascending. Hint: In MySQL, `DAY(signup_date)` gets the day of month.",
    solutionSql: "SELECT user_id, username, signup_date FROM users WHERE DAY(signup_date) BETWEEN 10 AND 20 ORDER BY signup_date ASC;",
    ordered: true
  },
  {
    id: 88,
    topic: "Date & Time Manipulation",
    difficulty: "Hard",
    title: "Monthly Transaction Growth Rates",
    scenario: "finance",
    description: "Calculate month-over-month growth of transaction amounts for account 10001. First calculate total monthly withdraw/deposit net amounts for 2025. Then calculate the growth rate as `(current_month - prev_month) * 100.0 / prev_month`. Return `month` (e.g. '2025-01'), `monthly_net`, and `growth_rate`. Hint: Use `DATE_FORMAT(transaction_timestamp, '%Y-%m')` to group transactions by month.",
    solutionSql: "WITH MonthlyNet AS (SELECT DATE_FORMAT(transaction_timestamp, '%Y-%m') AS month, SUM(CASE WHEN transaction_type = 'Deposit' THEN amount ELSE -amount END) AS net_val FROM transactions WHERE account_id = 10001 GROUP BY month), RankedMonthly AS (SELECT month, net_val, LAG(net_val) OVER (ORDER BY month ASC) AS prev_net_val FROM MonthlyNet) SELECT month, net_val AS monthly_net, ((net_val - prev_net_val) * 100.0 / prev_net_val) AS growth_rate FROM RankedMonthly;",
    ordered: true
  },

  // ==========================================
  // TOPIC 10: SET OPERATIONS (89-96)
  // ==========================================
  {
    id: 89,
    topic: "Set Operations",
    difficulty: "Easy",
    title: "Unified Email Directory",
    scenario: "hr",
    description: "Combine all customer email addresses (from `customers`) and all employee email addresses (from `employees`) into a single master mailing list. Return the distinct list of emails in a single column named `email_address`.",
    solutionSql: "SELECT email AS email_address FROM customers UNION SELECT email AS email_address FROM employees;",
    ordered: false
  },
  {
    id: 90,
    topic: "Set Operations",
    difficulty: "Easy",
    title: "Intersect Active Account IDs",
    scenario: "finance",
    description: "Find all account IDs that have recorded at least one transaction in the month of January 2025 AND have an active Checking account. Use the `INTERSECT` operator. Return `account_id`.",
    solutionSql: "SELECT account_id FROM transactions WHERE transaction_timestamp LIKE '2025-01-%' INTERSECT SELECT account_id FROM accounts WHERE account_type = 'Checking';",
    ordered: false
  },
  {
    id: 91,
    topic: "Set Operations",
    difficulty: "Easy",
    title: "IT but Non-Finance Employees",
    scenario: "hr",
    description: "Find employee IDs who are programmers ('IT_PROG') but do not report to employee 103. Use `EXCEPT`. Return `employee_id`.",
    solutionSql: "SELECT employee_id FROM employees WHERE job_id = 'IT_PROG' EXCEPT SELECT employee_id FROM employees WHERE manager_id = 103;",
    ordered: false
  },
  {
    id: 92,
    topic: "Set Operations",
    difficulty: "Medium",
    title: "Union All Global Contacts",
    scenario: "hr",
    description: "Generate a list of contacts with titles. Combine employees and customers. Employees should have the title 'Staff' and customers should have the title 'Client'. Return `full_name`, `email`, and `contact_type` using `UNION ALL`. Hint: Combine names using `CONCAT()` in MySQL.",
    solutionSql: "SELECT CONCAT(first_name, ' ', last_name) AS full_name, email, 'Staff' AS contact_type FROM employees UNION ALL SELECT CONCAT(first_name, ' ', last_name) AS full_name, email, 'Client' AS contact_type FROM customers;",
    ordered: false
  },
  {
    id: 93,
    topic: "Set Operations",
    difficulty: "Medium",
    title: "Products Sold vs Unsold Sets",
    scenario: "ecommerce",
    description: "Find the IDs of products that have stock quantity greater than 0 but have never been ordered. Return the product IDs using `EXCEPT`.",
    solutionSql: "SELECT product_id FROM products WHERE stock_quantity > 0 EXCEPT SELECT product_id FROM order_items;",
    ordered: false
  },
  {
    id: 94,
    topic: "Set Operations",
    difficulty: "Medium",
    title: "Customers and Employees City Intersection",
    scenario: "ecommerce",
    description: "Find cities where we have both registered customers and company offices (departments location). Return the list of cities using `INTERSECT` (need to join departments in the second set). Return `city`.",
    solutionSql: "SELECT city FROM customers INTERSECT SELECT location AS city FROM departments;",
    ordered: false
  },
  {
    id: 95,
    topic: "Set Operations",
    difficulty: "Hard",
    title: "Compound Set Exclusions",
    scenario: "hr",
    description: "Find departments that have active staff (employees hired after '2019-01-01') EXCEPT departments that have staff earning more than $15,000. Return `department_id`.",
    solutionSql: "SELECT department_id FROM employees WHERE hire_date > '2019-01-01' EXCEPT SELECT department_id FROM employees WHERE salary > 15000;",
    ordered: false
  },
  {
    id: 96,
    topic: "Set Operations",
    difficulty: "Hard",
    title: "Customer Purchase Venn Segments",
    scenario: "ecommerce",
    description: "Identify product IDs that were purchased in January 2025 but NOT in March 2025. Use set operations. Return `product_id`.",
    solutionSql: "SELECT product_id FROM order_items oi JOIN orders o ON oi.order_id = o.order_id WHERE o.order_date LIKE '2025-01-%' EXCEPT SELECT product_id FROM order_items oi JOIN orders o ON oi.order_id = o.order_id WHERE o.order_date LIKE '2025-03-%';",
    ordered: false
  },

  // ==========================================
  // TOPIC 11: SUBQUERIES VS JOINS OPTIMIZATION (97-102)
  // ==========================================
  {
    id: 97,
    topic: "Subqueries vs Joins Optimization",
    difficulty: "Easy",
    title: "In-to-Join Conversion",
    scenario: "ecommerce",
    description: "Convert a typical subquery query to a JOIN: Find customers who bought 'Wireless Headphones'. Rewrite it to avoid using a subquery (like `customer_id IN (...)`). Return customer `first_name`, `last_name`, and `email`.",
    solutionSql: "SELECT DISTINCT c.first_name, c.last_name, c.email FROM customers c JOIN orders o ON c.customer_id = o.customer_id JOIN order_items oi ON o.order_id = oi.order_id JOIN products p ON oi.product_id = p.product_id WHERE p.product_name = 'Wireless Headphones';",
    ordered: false
  },
  {
    id: 98,
    topic: "Subqueries vs Joins Optimization",
    difficulty: "Easy",
    title: "Not-In-to-Left-Join Conversion",
    scenario: "ecommerce",
    description: "Find customers who have never placed an order. The slow version uses `WHERE customer_id NOT IN (SELECT customer_id FROM orders)`. Rewrite this as a LEFT JOIN with an `IS NULL` check. Return `customer_id`, `first_name`, and `last_name`.",
    solutionSql: "SELECT c.customer_id, c.first_name, c.last_name FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.customer_id IS NULL;",
    ordered: false
  },
  {
    id: 99,
    topic: "Subqueries vs Joins Optimization",
    difficulty: "Medium",
    title: "Optimized Cohort aggregations",
    scenario: "hr",
    description: "Find the maximum salary and employee name earning it in each department. Instead of using a correlated subquery in the SELECT list, join the `employees` table to a pre-aggregated subquery in the FROM clause. Return `department_id`, employee `first_name`, `last_name`, and `salary`.",
    solutionSql: "SELECT e.department_id, e.first_name, e.last_name, e.salary FROM employees e JOIN (SELECT department_id, MAX(salary) AS max_sal FROM employees GROUP BY department_id) ds ON e.department_id = ds.department_id AND e.salary = ds.max_sal;",
    ordered: false
  },
  {
    id: 100,
    topic: "Subqueries vs Joins Optimization",
    difficulty: "Medium",
    title: "Correlated-to-Group-By Optimization",
    scenario: "ecommerce",
    description: "Find orders where the total amount matches the sum of the prices of their items. Instead of checking this with a correlated subquery for each order, join the `orders` table to a grouped `order_items` subquery. Return `order_id`, `total_amount`, and calculated `items_total`.",
    solutionSql: "SELECT o.order_id, o.total_amount, oi_sum.items_total FROM orders o JOIN (SELECT order_id, SUM(quantity * unit_price) AS items_total FROM order_items GROUP BY order_id) oi_sum ON o.order_id = oi_sum.order_id WHERE o.total_amount = oi_sum.items_total;",
    ordered: false
  },
  {
    id: 101,
    topic: "Subqueries vs Joins Optimization",
    difficulty: "Hard",
    title: "Optimize Self-Joined Subquery to Window",
    scenario: "hr",
    description: "Find the salary rank of employees within their department. Rather than computing it using a slow self-joined correlated subquery: `SELECT COUNT(*) FROM employees e2 WHERE e2.dept = e.dept AND e2.sal > e.sal`, rewrite it to use the Window `DENSE_RANK()` function. Return `department_id`, `first_name`, `last_name`, `salary`, and `dept_salary_rank`.",
    solutionSql: "SELECT department_id, first_name, last_name, salary, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS dept_salary_rank FROM employees WHERE department_id IS NOT NULL;",
    ordered: false
  },
  {
    id: 102,
    topic: "Subqueries vs Joins Optimization",
    difficulty: "Hard",
    title: "Pre-aggregated High Volume Joins",
    scenario: "ecommerce",
    description: "Find customers who ordered more than 2 items in total. Optimize by aggregating `order_items` *before* joining with `orders` and `customers`. Return customer `customer_id`, `first_name`, and `total_items_count`.",
    solutionSql: "SELECT c.customer_id, c.first_name, o_sum.total_items FROM customers c JOIN orders o ON c.customer_id = o.customer_id JOIN (SELECT order_id, SUM(quantity) AS total_items FROM order_items GROUP BY order_id) o_sum ON o.order_id = o_sum.order_id GROUP BY c.customer_id HAVING SUM(o_sum.total_items) > 2;",
    ordered: false
  },

  // ==========================================
  // TOPIC 12: ADVANCED ANALYTICS & CASE STUDIES (103-112)
  // ==========================================
  {
    id: 103,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Easy",
    title: "Daily Active Users (DAU)",
    scenario: "analytics",
    description: "Calculate the Daily Active Users (DAU) for each day views were recorded. Daily active users is the count of distinct users who visited any page on a given day. Return the `view_date` (format 'YYYY-MM-DD') and `active_users`. Hint: In MySQL, use `DATE(view_timestamp)` to get the date part.",
    solutionSql: "SELECT DATE(view_timestamp) AS view_date, COUNT(DISTINCT user_id) AS active_users FROM page_views GROUP BY view_date;",
    ordered: false
  },
  {
    id: 104,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Easy",
    title: "Conversion Funnel Drop-off",
    scenario: "analytics",
    description: "Find the percentage of users who visited `/home` and also visited `/cart`. Return the count of `/home` viewers as `home_visitors`, `/cart` viewers as `cart_visitors`, and the conversion rate as `conversion_pct` (cart/home * 100.0).",
    solutionSql: "WITH HomeUsers AS (SELECT DISTINCT user_id FROM page_views WHERE page_path = '/home'), CartUsers AS (SELECT DISTINCT user_id FROM page_views WHERE page_path = '/cart') SELECT (SELECT COUNT(*) FROM HomeUsers) AS home_visitors, (SELECT COUNT(*) FROM CartUsers) AS cart_visitors, ((SELECT COUNT(*) FROM CartUsers) * 100.0 / (SELECT COUNT(*) FROM HomeUsers)) AS conversion_pct;",
    ordered: false
  },
  {
    id: 105,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Medium",
    title: "Customer Cohort Retention Rate",
    scenario: "analytics",
    description: "Calculate the percentage of users who signed up in May 2026 and returned to log in at least once in a subsequent day. Return the count of May signups as `signup_count`, returning users as `returned_count`, and retention rate as `retention_pct`. Hint: In MySQL, use `DATE(login_timestamp)` to compare dates.",
    solutionSql: "WITH MaySignups AS (SELECT user_id, signup_date FROM users WHERE signup_date LIKE '2026-05-%'), ReturningUsers AS (SELECT DISTINCT l.user_id FROM logins l JOIN MaySignups s ON l.user_id = s.user_id WHERE l.success = 1 AND DATE(l.login_timestamp) > s.signup_date) SELECT (SELECT COUNT(*) FROM MaySignups) AS signup_count, (SELECT COUNT(*) FROM ReturningUsers) AS returned_count, ((SELECT COUNT(*) FROM ReturningUsers) * 100.0 / (SELECT COUNT(*) FROM MaySignups)) AS retention_pct;",
    ordered: false
  },
  {
    id: 106,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Medium",
    title: "Department Peak Earning Share",
    scenario: "hr",
    description: "Find the percentage of each department's total salary budget that is paid to its single highest earner. Return `department_id`, `department_name`, `highest_salary`, and `salary_share_pct` (rounded to 2 decimal places).",
    solutionSql: "WITH DeptTotals AS (SELECT department_id, SUM(salary) AS total_budget, MAX(salary) AS max_salary FROM employees GROUP BY department_id) SELECT d.department_id, d.department_name, dt.max_salary AS highest_salary, ROUND((dt.max_salary * 100.0 / dt.total_budget), 2) AS salary_share_pct FROM DeptTotals dt JOIN departments d ON dt.department_id = d.department_id;",
    ordered: false
  },
  {
    id: 107,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Medium",
    title: "Product Inventory Alert Forecast",
    scenario: "ecommerce",
    description: "Write an inventory replenishing report. Find products with low stock (stock < 30) and calculate their total units sold in orders. Return `product_id`, `product_name`, current `stock_quantity`, total units sold as `units_sold`, and status: if stock + sold < 50 'Critical Reorder', otherwise 'Monitor'.",
    solutionSql: "SELECT p.product_id, p.product_name, p.stock_quantity, COALESCE(SUM(oi.quantity), 0) AS units_sold, CASE WHEN (p.stock_quantity + COALESCE(SUM(oi.quantity), 0)) < 50 THEN 'Critical Reorder' ELSE 'Monitor' END AS status FROM products p LEFT JOIN order_items oi ON p.product_id = oi.product_id WHERE p.stock_quantity < 30 GROUP BY p.product_id, p.product_name, p.stock_quantity;",
    ordered: false
  },
  {
    id: 108,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Hard",
    title: "User Sessionization Analysis",
    scenario: "analytics",
    description: "Sessionize page views for user 1. A new session starts if the inactivity gap between consecutive page views is greater than 30 seconds. Return the page views with a column `is_new_session` (1 if new session, 0 otherwise) based on lag comparison of `view_timestamp`. Hint: In MySQL, you can use `TIMESTAMPDIFF(SECOND, prev_timestamp, view_timestamp) > 30`.",
    solutionSql: "WITH LaggedViews AS (SELECT page_path, view_timestamp, LAG(view_timestamp) OVER (ORDER BY view_timestamp ASC) AS prev_timestamp FROM page_views WHERE user_id = 1) SELECT page_path, view_timestamp, CASE WHEN prev_timestamp IS NULL OR TIMESTAMPDIFF(SECOND, prev_timestamp, view_timestamp) > 30 THEN 1 ELSE 0 END AS is_new_session FROM LaggedViews;",
    ordered: true
  },
  {
    id: 109,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Hard",
    title: "Customer Lifetime Value (LTV) Cohorts",
    scenario: "ecommerce",
    description: "Calculate Customer Lifetime Value (LTV) by grouping customers by their registration month (cohort) and dividing the total spending of that cohort by the number of customers in the cohort. Return `signup_cohort`, `customer_count`, `total_revenue`, and `ltv`. Sort by signup cohort. Hint: In MySQL, use `DATE_FORMAT(signup_date, '%Y-%m')`.",
    solutionSql: "WITH CustSpend AS (SELECT c.customer_id, DATE_FORMAT(c.signup_date, '%Y-%m') AS signup_cohort, COALESCE(SUM(o.total_amount), 0.00) AS total_spent FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.customer_id) SELECT signup_cohort, COUNT(customer_id) AS customer_count, SUM(total_spent) AS total_revenue, (SUM(total_spent) * 1.0 / COUNT(customer_id)) AS ltv FROM CustSpend GROUP BY signup_cohort ORDER BY signup_cohort ASC;",
    ordered: true
  },
  {
    id: 110,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Hard",
    title: "Gaps and Islands Streak Analysis",
    scenario: "analytics",
    description: "Identify consecutive successful login days for user 1. For each login, assign a 'streak group' by subtracting the row number of the login from the login date day-number (so consecutive days end up with the same group ID). Return `user_id`, `login_date`, and the difference as `streak_group`. Hint: In MySQL, you can use `DATE_SUB(login_date, INTERVAL rn DAY) AS streak_group` (grouping logins by date first).",
    solutionSql: "WITH UniqueLogins AS (SELECT DISTINCT user_id, DATE(login_timestamp) AS login_date FROM logins WHERE user_id = 1 AND success = 1), RankedLogins AS (SELECT user_id, login_date, ROW_NUMBER() OVER (ORDER BY login_date ASC) AS rn FROM UniqueLogins) SELECT user_id, login_date, DATE_SUB(login_date, INTERVAL rn DAY) AS streak_group FROM RankedLogins;",
    ordered: true
  },
  {
    id: 111,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Hard",
    title: "Active Churn & Retention Analytics",
    scenario: "ecommerce",
    description: "Calculate customer churn. Identify customers who placed orders in the first 90 days of 2025 ('2025-01-01' to '2025-03-31') but did NOT place any orders in the subsequent 90 days ('2025-04-01' to '2025-06-30'). Return their `customer_id`, `first_name`, `last_name`, and `email`.",
    solutionSql: "SELECT DISTINCT c.customer_id, c.first_name, c.last_name, c.email FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_date BETWEEN '2025-01-01' AND '2025-03-31' EXCEPT SELECT DISTINCT c.customer_id, c.first_name, c.last_name, c.email FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_date BETWEEN '2025-04-01' AND '2025-06-30';",
    ordered: false
  },
  {
    id: 112,
    topic: "Advanced Analytics & Case Studies",
    difficulty: "Hard",
    title: "Peak Hourly Activity Share",
    scenario: "analytics",
    description: "Determine the peak transaction hours of the day. Extract the hour of the day (0-23) from the event timestamp. Return the hour as `event_hour`, count of events in that hour as `event_count`, and percentage share of total events as `pct_share`. Sort by event count descending. Hint: In MySQL, `HOUR(event_timestamp)` gets the hour.",
    solutionSql: "WITH HourlyCounts AS (SELECT HOUR(event_timestamp) AS event_hour, COUNT(*) AS hourly_count FROM events GROUP BY event_hour), TotalEvents AS (SELECT COUNT(*) AS total_count FROM events) SELECT hc.event_hour, hc.hourly_count AS event_count, (hc.hourly_count * 100.0 / te.total_count) AS pct_share FROM HourlyCounts hc CROSS JOIN TotalEvents te ORDER BY event_count DESC;",
    ordered: true
  },
];

// Exporting data for use in script tags or ES modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SCENARIOS, QUESTIONS };
}
