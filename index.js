import dotenv from 'dotenv'

import express from "express";
const app = express();
const port = 3000;
dotenv.config()

const githubData = {
  login: "AchintKumar01",
  id: 179737226,
  node_id: "U_kgDOCraSig",
  avatar_url: "https://avatars.githubusercontent.com/u/179737226?v=4",
  gravatar_id: "",
  url: "https://api.github.com/users/AchintKumar01",
  html_url: "https://github.com/AchintKumar01",
  followers_url: "https://api.github.com/users/AchintKumar01/followers",
  following_url:
    "https://api.github.com/users/AchintKumar01/following{/other_user}",
  gists_url: "https://api.github.com/users/AchintKumar01/gists{/gist_id}",
  starred_url:
    "https://api.github.com/users/AchintKumar01/starred{/owner}{/repo}",
  subscriptions_url: "https://api.github.com/users/AchintKumar01/subscriptions",
  organizations_url: "https://api.github.com/users/AchintKumar01/orgs",
  repos_url: "https://api.github.com/users/AchintKumar01/repos",
  events_url: "https://api.github.com/users/AchintKumar01/events{/privacy}",
  received_events_url:
    "https://api.github.com/users/AchintKumar01/received_events",
  type: "User",
  user_view_type: "public",
  site_admin: false,
  name: "Achint Kumar",
  company: null,
  blog: "",
  location: null,
  email: null,
  hireable: null,
  bio: null,
  twitter_username: null,
  public_repos: 7,
  public_gists: 0,
  followers: 0,
  following: 0,
  created_at: "2024-08-28T16:32:21Z",
  updated_at: "2026-01-25T10:06:45Z",
};

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/twitter", (req, res) => {
  res.send("achintkumar");
});

app.get("/login", (req, res) => {
  res.send("<h1>please login</h1>");
});

app.get("/github", (req, res) =>{
  res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
