-- Insert default admin user
-- Run this after the application starts and tables are created
INSERT INTO admins (email, password, created_date) 
VALUES ('admin@bank.com', 'admin123', NOW())
ON DUPLICATE KEY UPDATE email = email;

