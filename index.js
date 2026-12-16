const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const supabaseClient = require('@supabase/supabase-js');
const supabaseSsr = require('@supabase/ssr');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

function createSupabaseClient(req, res){
  const options = {
    cookies: {
      getAll() {
        var result = new Array();
        Object.entries(req.cookies).forEach(pair => {
          const object = {
            "name": pair[0],
            "value": pair[1]
          }
          result.push(object);
        });
        return result;
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(cookie => {
          res.cookie(cookie.name, cookie.value, cookie.options);
        });
      }
    }
  };

  return supabaseSsr.createServerClient(supabaseUrl, supabaseKey, options)
}

app.get('/', (req, res) => {
  res.sendFile('public/Lobby.html', { root: __dirname });
});

app.post('/api/auth/anonymous', async (req, res) => {
  console.log('Attempting to anouymously login');

  const client = createSupabaseClient(req, res);
  const { data, error } = await client.auth.getUser()

  if (error instanceof supabaseClient.AuthSessionMissingError) {
    const cli = await client.auth.signInAnonymously({});
    res.json(cli.data.user.id);
    return cli.data.user.id;
  } 
  else if (error){
    console.log(`Error: ${error.message}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } 
  else {
    res.json(data.user.id);
    return data.user.id;
  }
});

app.get('/api/characters/random', async (req, res) => {
  console.log('Attempting to get 10 random characters');

  const data = await fetch("https://randomuser.me/api/?results=10");

  if (!data.ok) {
    console.log(`Error: ${JSON.stringify(data.status)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    const jsonData = await data.json()
    console.log(`Recieved Data: ${JSON.stringify(jsonData)}`);
    res.json(jsonData);
  }

  console.log(Object.keys(req.cookies));
});

app.get('/api/message/random', async (req, res) => {
  console.log('Attempting to get 1 random message');

  const data = await fetch("https://api.adviceslip.com/advice");

  if (!data.ok) {
    console.log(`Error: ${JSON.stringify(data.status)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    const jsonData = await data.json()
    console.log(`Recieved Data: ${JSON.stringify(jsonData)}`);
    res.json(jsonData);
  }
});

app.post('/api/characters', async (req, res) => {
  console.log('Attempting to add character');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const client = createSupabaseClient(req, res);
  const { data: d, error: err } = await client.auth.getUser();

  if (!d.user) {
    console.log("Failed to access visitor identity.");
    res.statusCode = 401;
    res.json({
      message: 'User not exist'
    })
    return;
  }

  const id = req.body.uuid;
  const name = req.body.username;
  const country = req.body.country;
  const visitor_belongs = d.user.id;
  
  if (name == "" || country == ""){
    console.log("Name or country is empty!");
    res.statusCode = 400;
    res.json({
      message: 'Name or country is empty'
    })
    return;
  }

  const { data, error } = await client
    .from('characters')
    .insert([
      {
        id: id,
        name: name,
        country: country,
        visitor_belongs: visitor_belongs
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/api/messages', async (req, res) => {
  console.log('Attempting to add message');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const client = createSupabaseClient(req, res);
  const { data: d, error: err } = await client.auth.getUser();

  if (!d.user) {
    console.log("Failed to access visitor identity.");
    res.statusCode = 401;
    res.json({
      message: 'User not exist'
    })
    return;
  }

  const character_belongs = req.body.uuid;
  const sender = "user";
  const content = req.body.content;

  if (content.trim() == ""){
    console.log("Message cannot be empty!");
    res.statusCode = 400;
    res.json({
      message: 'Message cannot be empty'
    })
    return;
  }

  const { data, error } = await client
    .from('messages')
    .insert([
      {
        character_belongs: character_belongs,
        sender: sender,
        content: content
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/api/characters', async (req, res) => {
  console.log('Attempting to get message');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const client = createSupabaseClient(req, res);
  const { data: d, error: err } = await client.auth.getUser();

  if (!d.user) {
    console.log("Failed to access visitor identity.");
    res.statusCode = 401;
    res.json({
      message: 'User not exist'
    })
    return;
  }

  const { data, error } = await client.from('characters').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
