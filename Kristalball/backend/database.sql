
CREATE TABLE bases(
id SERIAL PRIMARY KEY,
name TEXT,
location TEXT
);

CREATE TABLE equipment(
id SERIAL PRIMARY KEY,
name TEXT,
type TEXT
);

CREATE TABLE users(
id SERIAL PRIMARY KEY,
name TEXT,
email TEXT UNIQUE,
password TEXT,
role TEXT,
base_id INT REFERENCES bases(id)
);

CREATE TABLE purchases(
id SERIAL PRIMARY KEY,
equipment_id INT REFERENCES equipment(id),
base_id INT REFERENCES bases(id),
quantity INT,
created_by INT REFERENCES users(id),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transfers(
id SERIAL PRIMARY KEY,
equipment_id INT REFERENCES equipment(id),
from_base_id INT,
to_base_id INT,
quantity INT,
created_by INT REFERENCES users(id),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE assignments(
id SERIAL PRIMARY KEY,
equipment_id INT REFERENCES equipment(id),
base_id INT,
quantity INT,
personnel TEXT,
created_by INT REFERENCES users(id),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE expenditures(
id SERIAL PRIMARY KEY,
equipment_id INT REFERENCES equipment(id),
base_id INT,
quantity INT,
reason TEXT,
created_by INT REFERENCES users(id),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
