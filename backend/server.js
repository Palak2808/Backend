// require('dotenv').config();
import express from 'express'; //module js
// import cors from "cors"
const app = express();
const port = process.env.PORT || 3000;

const githubData = {
  "login": "palak",
  "id": 958909,
  "node_id": "MDQ6VXNlcjk1ODkwOQ==",
  "avatar_url": "https://avatars.githubusercontent.com/u/958909?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/palak",
  "html_url": "https://github.com/palak",
  "followers_url": "https://api.github.com/users/palak/followers",
  "following_url": "https://api.github.com/users/palak/following{/other_user}",
  "gists_url": "https://api.github.com/users/palak/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/palak/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/palak/subscriptions",
  "organizations_url": "https://api.github.com/users/palak/orgs",
  "repos_url": "https://api.github.com/users/palak/repos",
  "events_url": "https://api.github.com/users/palak/events{/privacy}",
  "received_events_url": "https://api.github.com/users/palak/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Palak",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": true,
  "bio": null,
  "twitter_username": null,
  "public_repos": 6,
  "public_gists": 0,
  "followers": 1,
  "following": 2,
  "created_at": "2011-08-04T12:32:27Z",
  "updated_at": "2026-06-17T11:33:02Z"
}

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.get("/github",(req,res)=>{
  res.json(githubData)
})

app.get("/twitter", (req, res) => {
  res.send("Twitter page");
});

//get a  list of 5 jokes

app.get("/api/jokes", (req, res) => {
const jokes=[
  {
    id:1,
    title:"Joke 1",
    content:"Why did the scarecrow win an award? Because he was outstanding in his field!"
  },
    {
    id:1,
    title:"Joke 1",
    content:"Why did the scarecrow win an award? Because he was outstanding in his field!"
  },
    {
    id:1,
    title:"Joke 1",
    content:"Why did the scarecrow win an award? Because he was outstanding in his field!"
  },
    {
    id:1,
    title:"Joke 1",
    content:"Why did the scarecrow win an award? Because he was outstanding in his field!"
  },
    {
    id:1,
    title:"Joke 1",
    content:"Why did the scarecrow win an award? Because he was outstanding in his field!"
  }, 
]
  res.send(jokes)
})

app.use(express.static('dist'))

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});