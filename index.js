import "dotenv/config"
import express, { json } from "express"
import { ApiError } from "./utils/ApiError.js";
import { ApiResponse } from "./utils/ApiResponse.js";

const app = express();
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ limit: '16kb', extended: true }));

const PORT = process.env.PORT || 8000
let cache = {};
app.get('/api/news', async (req, res) => {
    try {

        const { author, min_date, source_name, query } = req.query;

        if (!query) {
            throw new ApiError(401, "Valid Query is required")
        }

        if (!author && !min_date && !source_name && cache[query]) {
            return res.status(200).json(
                new ApiResponse(200, cache[query], "successfully fetched news")
            )
        }

        const result = await fetch(`https://serpapi.com/search.json?engine=google_news&q=${query}&gl=us&hl=en&api_key=${process.env.SERPAPI_API_KEY}`);
        const data = await result.json()

        if (!data || Array.isArray(data) || data.length === 0 || data.search_metadata.status !== "Success") {
            throw new ApiError(500, "Failed to search");
        }

        let news_results = data.news_results;

        if (!news_results) {
            throw new ApiError(404, "News not found");
        }

        if (author) {
            console.log(author)
            const authLower = author.toLowerCase()
            console.log(authLower)
            const updated_results = news_results.filter((n) =>
                n.source?.authors?.some((a) => a.toLowerCase().includes(authLower)))
            if (Array.isArray(updated_results) && updated_results.length === 0) {
                throw new ApiError(404, "News not found with this author");
            }
            news_results = updated_results
        }

        console.log(news_results)

        if (min_date) {
            const user_date = new Date(min_date)
            const updated_results = news_results.filter((n) =>
                n.iso_date && new Date(n.iso_date) >= user_date
            )
            if (Array.isArray(updated_results) && updated_results.length === 0) {
                throw new ApiError(404, "News not found within this date");
            }
            news_results = updated_results
        }

        if (source_name) {
            const source_name_lower = source_name.toLowerCase()
            const updated_results = news_results.filter((n) =>
                n.source?.name.toLowerCase() === source_name_lower
            )
            if (Array.isArray(updated_results) && updated_results.length === 0) {
                throw new ApiError(404, "News not found with this source name");
            }
            news_results = updated_results
        }

        cache[query] = news_results

        return res.status(200).json(
            new ApiResponse(200, news_results, "successfully fetched news")
        )

    } catch (error) {
        console.error(`news :: error :: ${error}`);
        return res.status(error.status || 500).json(
            new ApiError(error.status || 500, error.message)
        );
    }
})

app.get('/api/github/user/:username/repos', async (req, res) => {
    try {
        const { username } = req.params;
        const { language, forks_count, watchers, open_issues } = req.query;
        const userRepoKey = `${username}_repos`;

        if (!username) {
            throw new ApiError(401, "Username is required");
        }

        if (!language && !forks_count && !watchers && !open_issues && cache[userRepoKey]) {
            return res.status(200).json(
                new ApiResponse(200, cache[userRepoKey], "successfully fetched user data")
            )
        }

        const result = await fetch(`https://api.github.com/users/${username}/repos`);
        let data = await result.json();

        if (data.message === "Not Found") {
            throw new ApiError(404, "User not found");
        }

        if (Array.isArray(data) && data.length === 0) {
            throw new ApiError(404, "User has no public repositories");
        }

        if (language) {
            data = data.filter(d => d.language && d.language.toLowerCase() === language.toLowerCase())
        }

        if (forks_count > 0) {
            const forks_count_num = parseInt(forks_count)
            data = data.filter(d => d.forks_count >= forks_count_num)
        }

        if (watchers > 0) {
            const watchers_num = parseInt(watchers)
            data = data.filter(d => d.watchers >= watchers_num)
        }

        if (open_issues > 0) {
            const open_issues_num = parseInt(open_issues)
            data = data.filter(d => d.open_issues >= open_issues_num)
        }

        cache[userRepoKey] = data

        return res.status(200).json(
            new ApiResponse(200, data, "successfully fetched userdata")
        )

    } catch (error) {
        console.error(`githubaApi :: ${error}`);
        return res.status(error.status || 500).json(
            new ApiError(error.status || 500, error.message)
        );
    }
})

app.get('/api/github/repo/:username/:repo', async (req, res) => {
    try {
        const { username, repo } = req.params;
        const repoKey = `${username}_${repo}_details`;

        if (!username) {
            throw new ApiError(401, "Username is required");
        }

        if (cache[repoKey]) {
            return res.status(200).json(
                new ApiResponse(200, cache[repoKey], "successfully fetched user repo data")
            )
        }


        const result = await fetch(`https://api.github.com/repos/${username}/${repo}`);
        const data = await result.json();

        if (!data) {
            throw new ApiError(500, "Failed to get user repo data");
        }

        if (data.message === "Not Found") {
            throw new ApiError(404, "User Repo not found");
        }

        cache[repoKey] = data

        return res.status(200).json(
            new ApiResponse(200, data, "successfully fetched user repo data")
        )

    } catch (error) {
        console.error(`githubaApi :: error :: ${error}`);
        return res.status(error.status || 500).json(
            new ApiError(error.status || 500, error.message)
        );
    }
})

app.post('/api/webhook', async (req, res) => {
    try {
        const { repository } = req.body;

        return res.status(200).json(
            new ApiResponse(200, repository, "successfully trigerred")
        );

    } catch (error) {
        console.error(`webhookApi :: error :: ${error}`);
        return res.status(error.status || 500).json(
            new ApiError(error.status || 500, error.message)
        );
    }
})

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`)
})