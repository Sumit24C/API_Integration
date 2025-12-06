
---

# API Integration Assignment – Global Trend Internship

This project is built as part of the **API Integration Internship Assignment** for **Global Trend**.

* REST API consumption
* Data filtering and processing
* Error handling
* Caching
* Clean API design
* Documentation

The backend integrates **SerpAPI** and the **GitHub REST API** to fetch, filter, and return structured JSON data efficiently.

---

# 1. Features

## A. News API Integration (SerpAPI – Google News)

* Search news articles by keyword
* Filter by author
* Filter by publication date
* Filter by news source
* In-memory caching for faster retrieval

## B. GitHub API Integration

* Fetch GitHub user profile
* Fetch user repositories
* Apply filters:

  * Programming language
  * Minimum forks
  * Minimum watchers
  * Minimum open issues
* Fetch details of a single repository
* Caching of user data and repo data

---

# 2. Project Structure

```
/project-root
│
├── /utils
│   ├── ApiError.js
│   └── ApiResponse.js
│
├── index.js
└── README.md
```

---

# 3. Tech Stack

* Node.js
* Express.js
* SerpAPI (Google News)
* GitHub REST API (v3)
* In-memory caching

---

# 4. Setup and Installation

## Step 1: Clone the repository

```bash
git clone https://github.com/Sumit24C/API_Integration.git
cd API_Integration
```

## Step 2: Install dependencies

```bash
npm install
```

## Step 3: Create a `.env` file

```
SERPAPI_API_KEY=your_serpapi_key
PORT=8000
```

## Step 4: Start the server

```bash
node index.js
```

Server URL (Deployed on Render):
[https://api-integrate-juar.onrender.com/](https://api-integrate-juar.onrender.com/)

---

# 5. API Endpoints

---

## 5.1 News Search Endpoint

**GET** `/api/news`

### Query Parameters

| Parameter     | Description                |
| ------------- | -------------------------- |
| `query`       | (required) search keyword  |
| `author`      | filter by author name      |
| `min_date`    | filter by publication date |
| `source_name` | filter by news source      |

### Example Request

```
GET /api/news?query=pizza&author=Katie&source_name=BBC
```

---

## 5.2 GitHub User Profile

**GET** `/api/github/user/:username`

### Example Request

```
GET /api/github/user/Sumit24C
```

---

## 5.3 GitHub User Repositories

**GET** `/api/github/user/:username/repos`

### Filters

| Parameter     | Description                    |
| ------------- | ------------------------------ |
| `language`    | Filter by programming language |
| `forks_count` | Minimum number of forks        |
| `watchers`    | Minimum watchers               |
| `open_issues` | Minimum open issues            |

### Example Request

```
GET /api/github/user/Sumit24C/repos?language=JavaScript&forks_count=5
```

---

## 5.4 GitHub Single Repository Details

**GET** `/api/github/repo/:username/:repo`

### Example Request

```
GET /api/github/repo/Sumit24C/feedbackIP
```

---

# 6. Error Handling

All errors return a consistent JSON format:

```json
{
  "status": 404,
  "message": "User not found",
  "success": false,
  "data": null
}
```

Handled cases include:

* Missing parameters
* Invalid responses
* User not found
* Repository not found
* Empty result sets
* External API failures

---

# 7. Caching Behavior

This project uses simple in-memory caching.

| Cache Key               | Stores                                  |
| ----------------------- | --------------------------------------- |
| `query`                 | News results for a specific search term |
| `username_repos`        | List of GitHub user's repositories      |
| `username_repo_details` | Details of a single repository          |

Caching resets after server restart.

---

# 8. Screenshots

### 1. News API Response

Request: `GET /api/news?query=pizza&author=david foot` <img width="1355" height="873" src="https://github.com/user-attachments/assets/3c05c3de-a911-4335-8575-55db02d3a1b9" />

---

### 2. GitHub Repo List with Language Filter

Request: `GET /api/github/user/Sumit24C/repos?language=javascript` <img width="1383" height="881" src="https://github.com/user-attachments/assets/fe0a6839-3a40-40f4-b14a-89dda0322b7c" />

---

### 3. GitHub Single Repository Details

Request: `GET /api/github/repo/Sumit24C/feedbackIP` <img width="1333" height="869" src="https://github.com/user-attachments/assets/ba21ed61-bf60-4520-b770-0e39010f2884" />

---

# 9. Assumptions and Notes

* Caching is in-memory and resets when server restarts.
* Only public GitHub data is used.
* Filtering is performed after retrieving full dataset.
* SerpAPI requires a valid API key.
* This project is focused on API integration, not authentication or persistent databases.

---

# 10. Conclusion

This project demonstrates:

* Integration with multiple third-party APIs
* Building structured backend endpoints
* Implementing filtering mechanisms
* Applying robust error handling
* Using caching to optimize performance
* Delivering clean, maintainable documentation

---
