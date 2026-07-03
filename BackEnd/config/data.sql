CREATE TABLE IF NOT EXISTS users (
        id          SERIAL PRIMARY KEY,
        email       VARCHAR(255)  UNIQUE NOT NULL,
        password    TEXT          NOT NULL,
        is_admin    BOOLEAN       DEFAULT FALSE,
        created_at  TIMESTAMP     DEFAULT NOW(),
        updated_at  TIMESTAMP     DEFAULT NOW()
      );

CREATE TABLE IF NOT EXISTS workouts (
      id          SERIAL PRIMARY KEY,
      user_id     INTEGER       NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name        VARCHAR(50)   UNIQUE NOT NULL,
      duration    VARCHAR(50)   NOT NULL,
      status      VARCHAR(50)   DEFAULT 'Pending',
      created_at  TIMESTAMP     DEFAULT NOW(),
      updated_at  TIMESTAMP     DEFAULT NOW()
    ); 