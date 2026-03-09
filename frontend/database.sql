CREATE TABLE IF NOT EXISTS tourists (
  id          VARCHAR(20) PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  "lastName"  VARCHAR(100) NOT NULL,
  country     VARCHAR(100) NOT NULL,
  age         INTEGER NOT NULL,
  email       VARCHAR(150) NOT NULL,
  phone       VARCHAR(30) NOT NULL,
  place       VARCHAR(100) NOT NULL
);

-- Verificar que se creó
SELECT * FROM tourists;
