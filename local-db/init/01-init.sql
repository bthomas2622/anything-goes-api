CREATE TABLE cities (
    id VARCHAR PRIMARY KEY,
    city VARCHAR,
    city_ascii VARCHAR,
    state_id VARCHAR(2),
    state_name VARCHAR,
    county_fips VARCHAR,
    county_name VARCHAR,
    lat DECIMAL(9,4),
    lng DECIMAL(9,4),
    population INTEGER,
    density DECIMAL(10,1),
    source VARCHAR,
    military BOOLEAN,
    incorporated BOOLEAN,
    timezone VARCHAR,
    ranking INTEGER,
    zips TEXT
);

COPY cities(id, city, city_ascii, state_id, state_name, county_fips, county_name, lat, lng, population, density, source, military, incorporated, timezone, ranking, zips)
FROM '/docker-entrypoint-initdb.d/cities.csv' 
DELIMITER ',' 
CSV HEADER;