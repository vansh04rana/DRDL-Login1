CREATE DATABASE mydb;
USE mydb;
CREATE TABLE duty_schedule (
  duty_no INT AUTO_INCREMENT PRIMARY KEY,
  duty_point VARCHAR(50) NOT NULL,
  duty_date DATE NOT NULL,
  duty_shift VARCHAR(50) NOT NULL,
  pers_no INT NOT NULL,
  duty_day VARCHAR(30) NOT NULL,
  standby_officer VARCHAR(150)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
SHOW TABLES;
DESCRIBE duty_schedule;
INSERT INTO duty_schedule
(duty_point, duty_date, duty_shift, pers_no, duty_day, standby_officer)
VALUES
('Main Gate', '2026-02-06', 'Morning', 1001, 'Thursday', 'Officer Sharma');
SELECT * FROM duty_schedule;