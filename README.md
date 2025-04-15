# Network API Schema

## Endpoints for http://autofinder.com/api/cars:

### [GET] http://autofinder.com/api/cars/years

- **Request:** None

- **Response:**

  ```ts
  {
    // { data: ["2012", "2013"]}
    data: STRING![] | null;
    error: STRING;
  }
  ```

### [GET] http://autofinder.com/api/cars/makes?year={selectedYear}

- **Request:**

  ```ts
  selectedYear: STRING!;
  ```

- **Response:**

  ```ts
  {
    // { data: ["Subara", "Ford", "Jeep"]}
    data: STRING![] | null;
    error: STRING;
  }
  ```

### [GET] http://autofinder.com/api/cars/models?year={selectedYear}&make={selectedMake}

- **Request:**

  ```ts
  selectedYear: STRING!;
  make: STRING!;
  ```

- **Response:**

  ```ts
    {
      // { data: ["LX", "SLX", "LUX"]}
      data: STRING![] | null;
      error: STRING;
    }
  ```

### [POST] http://autofinder.com/api/cars/information

- **Request:**

  ```ts
  {
    name: STRING!;
    email: STRING!; // Unique emails only
    year: STRING!;
    make: STRING!;
    model: STRING!;
  }
  ```

- **Response:**

  ```ts
  {
    data: {
      name: STRING;
      email: STRING;
    }
    success: BOOLEAN!;
    error: STRING;
  }
  ```
