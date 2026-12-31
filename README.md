# Angels Bud World

A free 3D learning game for Angels Bud students. Students run, jump and battle to answer
Math, English, Bahasa Malaysia and Sejarah / Science questions (Grades 1 to 7).

**Play:** https://angelsbudkjginstructor-pixel.github.io/angelsbudworld/

**In the game:** a full story in 3 chapters, build your own level, Calm Island (a quiet place with no timers), Endless Quest, Star Road, Falling Floor, 11 mini-games, a power for every pet, Lost Temple, Sky Tower, Brain Run, Boss Raid (10 bosses, 3 levels), Egg Island, Garden, Arcade, My Home, rides, boss potions, holiday items, hidden chests and surprise events.

## For teachers
1. Open the teacher link (ask Teacher Hafifi for it), type the PIN and tap **Open a room**.
2. Give students the 4-letter code. They type it and tap **Join**.
3. Keep your tab open. Closing it closes the room.

4. **Student levels:** when a student sends a level, check the map and the questions, then tap **Approve** or **Not yet**. Nobody else sees it before that. Approved levels are kept in the browser you use, so always open the teacher link on the same computer.
5. **Laptop and phone together:** on the laptop open **📱 Use my phone too** and tap **Show a link code**. On the phone open the teacher link, type the PIN, tap **Control this class** and type the code. Next time no code is needed. The laptop page must stay open, because the class runs there.
6. **A student cannot join:** the message on the student's screen says why (wrong code, no game server, or a Wi-Fi that blocks the class room). On a blocking Wi-Fi the game uses our helper server by itself after about 5 seconds. If the message shows `helper ✘`, wait one minute (it may be waking up) and try again.
7. **Explorer Station (v21):** Malaysia Island with the sticker album, Class Town and Kart Racing. **🏎️ Kart race** on the teacher panel starts a race for everyone. The panel also shows how many bricks the Class Town has. The bricks are kept in the browser of the teacher's device, so use the same device and browser when you can.
8. **Job City (v22):** hospital, vet, restaurant, bank, hotel, City Council and fire station. Students pass an interview, work a shift and get a salary slip. Higher jobs and promotions (after 3, 8 and 15 shifts) have harder interviews: change `src/exam.js`. **🚨 City emergency** on the teacher panel brings the whole class to one big fire that they stop together. Tap it again to end it. Energy and illness only slow a student down a little. They are off in Calm mode. Numbers and texts to change: `src/needs.js` (energy, illness), `src/city.js` (places, menu), `src/jobs.js` (interviews, jobs, pay).

## Handover notes
- `index.html` is the whole game. This is the file students play.
- `src/` holds the same game in smaller parts. After changing a part, run `python3 build.py` to make a new `index.html`.
- Questions are in `src/2.js`. The correct answer is always written first; the game shuffles.
- Every year: update the holiday dates in `SEASONS` (`src/16.js`). Raya and Deepavali dates can move.
- For a new update: change `CFG.version` and `NEWS`, then run `build.py`. It also writes `version.json`, and open games show a "New update" button by themselves.
- The change log is at the top of the script in `index.html`.
- Progress is saved on each student's own computer. No student data is stored online.

Prepared by Hafifi-115 KJG, Angels Bud Academy

## Helper server (`relay/`)
- Runs on Render (free plan) as **angelsbud-helper**: https://angelsbud-helper.onrender.com . Opening that page shows if it is awake and how much data it sent.
- Only students whose Wi-Fi blocks the class room use it. It saves nothing and only accepts our game's website (`ORIGINS` in `relay/server.js`).
- Free limits are shared with the other Render projects in the same account.
- The helper does **not** update by itself when the code changes: open it on Render and choose **Manual Deploy**.
- The teacher page sends it a small sign of life every 4 minutes, so it stays awake during class.
