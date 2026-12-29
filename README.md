# Weiguang Station · 微光驿站

**A WeChat Mini Program that helped delivery riders find places to rest and residents keep up with local services.**

**Zhengyan Jiang · Full-stack developer, community news and personal accounts**<br>
Tongji University × local community service center · July–September 2025

A rider working late needs to know two things before making a detour. Is the station still open? Can I charge my phone there? In conversations with community staff, I learned which updates they wanted to share and which services were hard to find. I built the announcement feed and saved places so people could check for changes and return to useful locations.

Our team launched the Mini Program on WeChat in September 2025. Over the next six months, it served hundreds of users, covered 30–40 service locations and published more than 20 community announcements. This English edition recreates the experience with local sample data.

`JavaScript` `WXML` `WXSS` `WeChat Cloud Development` `Cloud Functions` `Cloud Database`

[My contributions](#my-contributions) · [Six screens](#six-screens) · [Run locally](#run-locally)

![A rider checks extended hours, finds Wenqiao Station, reviews its amenities and saves it for a later shift.](docs/walkthrough.gif)

*18-second walkthrough assembled from WeChat simulator screenshots. Tap indicators show the main actions.*

## My contributions

- **Community news.** I wrote the [announcement cloud function](examples/getAnnouncements/index.js) and connected it to the home feed, [news list](miniprogram/pages/announcements/announcements.js) and [article view](miniprogram/pages/announcement-detail/announcement-detail.js). The function filters notices by publication status, orders them newest first and limits the result. The list requests a larger set when a reader taps **Load more**.
- **Saved places.** I built the [saved list and filters](miniprogram/pages/favorite/favorite.js) and connected them to the team’s station map. Riders could bookmark a stop, find it again in their profile and remove it when it was no longer useful.
- **Personal accounts.** I developed the [profile](miniprogram/pages/profile/profile.js) and [editing screens](miniprogram/pages/edit-profile/edit-profile.js) and integrated user records with the original cloud backend. I worked with the team through integration, WeChat review and launch.

## Six screens

### Finding a rest stop

| Home | Station map | Hours and amenities |
| :---: | :---: | :---: |
| [![Rider services and news](docs/home.png)](docs/home.png) | [![Selected rest station](docs/map.png)](docs/map.png) | [![Opening hours and four amenities](docs/station.png)](docs/station.png) |

### Returning to a place and checking for changes

| Saved places | Community news | Extended hours |
| :---: | :---: | :---: |
| [![Saved stops by category](docs/saved.png)](docs/saved.png) | [![Recent announcements](docs/news.png)](docs/news.png) | [![Notice about evening opening hours](docs/article.png)](docs/article.png) |

## Run locally

1. Download the repository. Copy `project.example.json` to `project.config.json` in the repository root.
2. Import the root folder in WeChat DevTools. Choose the test account or use your own Mini Program AppID, then select **Compile**.
3. Open **Station map**, select **Riverside Stop** and tap the bookmark. Return to **Home → Profile → Saved places**. Riverside Stop should appear first. Recompile to reset the demo.

The [offline app](miniprogram/app.js) uses an illustrative map, sample locations, notices and an in-memory profile. Directions, contacts, event booking and feedback show informational messages. Sign-in is simulated. No cloud credentials are required.

The [original team project](https://github.com/HeisenbergWalterer/map-miniapp) used WeChat Cloud Development. This portfolio includes my original announcement function as a separate code sample. The offline app does not invoke it.
