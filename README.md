# Back to 2003, online chatting simulation

[Developer Manual](#developer-manual)

## Project description

This is a UMD student campus homework for INST377, fall 2026 semester!

The project is aimming to realize the chatting experience you might have in 2003 online chatting website. Users can simulate the interaction with the 

It based on javascript, Express framework, and used open api services including Random User Generator, Advice Slip API.

## Features

1. Public Chat Lobby: Here will display a public chatting room that who just came up with what a words in the lobby.

2. Random Character Generation: This will generate the character first sentence in public chatting room.

3. UUID-based Avatar Generation: Generate unique avatar to each characters by UUID.

4. Persistent Friend List: Persistify the friend list that users pick.

5. Private Chat Interface(TODO): Simulate the private chat between the user and the character.

6. Friend Distribution Chart: Statistic the distribution of the friends.

7. Anonymous Authentication: Anonymous website page login.

## Live Website

Access link: https://finalproject-five-steel.vercel.app/

## Target Browsers

|  |  |
|---|---|
| Google Chrome | Desktop |
| Microsoft Edge | Desktop |
| Mozilla Firefox | Desktop |

## Developer Manual

### Installation

##### Environment require:

- Node.js
- npm
- Git
- Supabase account

##### Process: 

1. Open the parent folder you would like to store the project

```bash
git clone git@github.com:oneder2/final_project.git
cd final_project
```

2. Install the necessary packages and start

```bash
npm install
```

### Envirounment Variables

- SUPABASE_URL: Supabase project URL
- SUPABASE_KEY: Supabase publishable API key

### Running the Application

```bash
node index.js
```

then http://localhost:3000

### Testing

| Test | Procedure | Expected Result |
|---|---|---|
| Character Loading | Open Lobby | 10 random characters appear |
| Anonymous Login | Refresh the page | The visitor identity remains unchanged |
| Add Friend | Click the + button | The character appears in the friend list |
| Data Persistence | Refresh Lobby | Saved friends remain available |
| Private Chat | Submit a message | The message appears on the page |
| Country Chart | Open World Map | The chart displays friend counts by country |

### API Documentation

| Method | Endpoint | Function | Request Body |
|---|---|---|---|
| GET | / | Load the Menu(Lobby Page) | \ |
| POST | /api/auth/anonymous | Create or restore anoymous identity | \ |
| GET | /api/characters/random | Access 10 random characters from Random User API | \ |
| GET | /api/message/random | Access random "advices" from Advice Slip API as the first sentence in public chatting room | \ |
| POST | /api/characters | Save the simulated characters as friends | uuid、username、country |
| GET | /api/characters | Access the character current user stored as friend | \ |
| POST | /api/messages (TODO) | Save the chatting message | uuid、content |

### Known Bugs and Limitations
- Add same character may lead to prime key confliction
- May not restore anoymous identity after refresh cookie
- Message is not yet stored to database
- Limited by reliability of the third-party API
- Mainly designed to desktop end user.
### Future Development

- Add message storage to database
- Add character chatting AI
- Planning to introduce AI chatting ability


