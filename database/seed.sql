-- Seed data for users table
-- Sample users matching dummyjson.com/users structure

INSERT INTO users 
  (first_name, last_name, username, email, gender, image, birthdate, phone, company, role, country, city, street)
VALUES
  ('John', 'Doe', 'johndoe', 'john.doe@example.com', 'male',
   'https://i.dummyjson.com/data/users/avatar/1.jpg', '1985-06-15', '+1-555-1234', 'Acme Inc', 'Developer', 'USA', 'New York', '123 Main St'),
  
  ('Jane', 'Smith', 'janesmith', 'jane.smith@example.com', 'female',
   'https://i.dummyjson.com/data/users/avatar/2.jpg', '1990-09-20', '+1-555-5678', 'Beta Corp', 'Manager', 'Canada', 'Toronto', '456 Queen St'),
  
  ('Sam', 'Lee', 'samlee', 'sam.lee@example.com', 'other',
   'https://i.dummyjson.com/data/users/avatar/3.jpg', '1995-02-10', '+44-20-5555', 'Gamma LLC', 'Designer', 'UK', 'London', '789 King Rd'),
  
  ('Michael', 'Johnson', 'michaelj', 'michael.johnson@example.com', 'male',
   'https://i.dummyjson.com/data/users/avatar/4.jpg', '1988-03-25', '+1-555-9012', 'Tech Solutions', 'Senior Developer', 'USA', 'San Francisco', '321 Market St'),
  
  ('Emily', 'Williams', 'emilyw', 'emily.williams@example.com', 'female',
   'https://i.dummyjson.com/data/users/avatar/5.jpg', '1992-07-12', '+1-555-3456', 'Digital Agency', 'Product Manager', 'USA', 'Los Angeles', '654 Sunset Blvd'),
  
  ('David', 'Brown', 'davidb', 'david.brown@example.com', 'male',
   'https://i.dummyjson.com/data/users/avatar/6.jpg', '1987-11-30', '+44-20-1234', 'Innovation Labs', 'CTO', 'UK', 'Manchester', '987 Innovation Ave'),
  
  ('Sarah', 'Davis', 'sarahd', 'sarah.davis@example.com', 'female',
   'https://i.dummyjson.com/data/users/avatar/7.jpg', '1993-04-18', '+1-555-7890', 'StartupXYZ', 'UX Designer', 'USA', 'Seattle', '147 Tech Park'),
  
  ('Robert', 'Miller', 'robertm', 'robert.miller@example.com', 'male',
   'https://i.dummyjson.com/data/users/avatar/8.jpg', '1986-08-05', '+1-555-2345', 'Cloud Services', 'DevOps Engineer', 'USA', 'Austin', '258 Cloud St'),
  
  ('Lisa', 'Wilson', 'lisaw', 'lisa.wilson@example.com', 'female',
   'https://i.dummyjson.com/data/users/avatar/9.jpg', '1991-12-22', '+1-555-6789', 'Finance Corp', 'Business Analyst', 'Canada', 'Vancouver', '369 Business Ave'),
  
  ('James', 'Moore', 'jamesm', 'james.moore@example.com', 'male',
   'https://i.dummyjson.com/data/users/avatar/10.jpg', '1989-05-14', '+44-20-5678', 'Media Group', 'Content Creator', 'UK', 'Birmingham', '741 Media Rd');
