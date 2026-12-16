var characters = new Array();

async function loadCharacterData() {
  await fetch('/api/characters/random')
    .then((result) => result.json())
    .then((resultJson) => {
        console.log(`Result JSON`, resultJson);

        characters = resultJson["results"];

        const table = document.createElement('table');
        table.setAttribute('id', 'characterTable');
        const tableRow = document.createElement('tr');

        const tableHeadingName = document.createElement('th');
        tableHeadingName.innerHTML = 'Username';
        
        const tableHeadingCountry = document.createElement('th');
        tableHeadingCountry.innerHTML = 'Country';

        
        tableRow.appendChild(tableHeadingName);
        tableRow.appendChild(tableHeadingCountry);

        table.appendChild(tableRow);

        // Add Data to the table
        resultJson["results"].forEach((character) => {
            const customerTableRow = document.createElement('tr');
            const customerTableName = document.createElement('td');
            const customerTableCountry = document.createElement('td');

            const userName = character["login"]["username"];
            const country = character["location"]["country"];
            
            customerTableCountry.innerHTML = country;
            
            const userChatLink = document.createElement('a');
            userChatLink.innerHTML = userName;
            userChatLink.href = `Chat.html?id=${character.login.uuid}&username=${character.login.username}&country=${character.location.country}`;
            customerTableName.appendChild(userChatLink);
            
            customerTableRow.appendChild(customerTableName);
            customerTableRow.appendChild(customerTableCountry);

            table.appendChild(customerTableRow);
        });

        const preExistingTable = document.getElementById('characterTable');
        if (preExistingTable) {
            preExistingTable.remove();
        }

        document.getElementById('characterList').appendChild(table);

        loadMessageData();
        // setInterval(loadMessageData, 8000);

        loadSavedCharacters();
    });
}

async function loadMessageData() {
  await fetch('/api/message/random')
    .then((result) => result.json())
    .then((resultJson) => {
        console.log(`Result JSON`, resultJson);
        
        const messageContainer = document.createElement("div");
        const randomIndex = Math.floor(Math.random() * characters.length);
        
        const nameBlock = document.createElement("div");
        nameBlock.textContent = characters[randomIndex].login.username;
        messageContainer.appendChild(nameBlock);
        
        const slipBlock = document.createElement("div");
        const slip = resultJson["slip"]["advice"];
        slipBlock.textContent = slip;
        messageContainer.appendChild(slipBlock);

        // const avatarBlock = document.createElement("div");
        // messageContainer.appendChild(avatarBlock);

        document.getElementById('chatList').appendChild(messageContainer);
    });
}

async function loadSavedCharacters() {
  await fetch('/api/characters', method="get")
    .then((result) => result.json())
    .then((resultJson) => {
        const table = document.createElement('table');
        table.setAttribute('id', 'friendTable');
        const tableRow = document.createElement('tr');

        const tableHeadingName = document.createElement('th');
        tableHeadingName.innerHTML = 'Username';
        
        const tableHeadingCountry = document.createElement('th');
        tableHeadingCountry.innerHTML = 'Country';

        
        tableRow.appendChild(tableHeadingName);
        tableRow.appendChild(tableHeadingCountry);

        table.appendChild(tableRow);

        // Add Data to the table
        resultJson["results"].forEach((character) => {
            const customerTableRow = document.createElement('tr');
            const customerTableName = document.createElement('td');
            const customerTableCountry = document.createElement('td');

            const uuid = character.id;
            const username = character.name;
            const country = character.country;
            
            customerTableCountry.innerHTML = country;
            
            const userChatLink = document.createElement('a');
            userChatLink.innerHTML = userName;
            userChatLink.href = `Chat.html?id=${character.login.uuid}&username=${character.login.username}&country=${character.location.country}`;
            customerTableName.appendChild(userChatLink);
            
            customerTableRow.appendChild(customerTableName);
            customerTableRow.appendChild(customerTableCountry);

            table.appendChild(customerTableRow);
        });

        const preExistingTable = document.getElementById('friendTable');
        if (preExistingTable) {
            preExistingTable.remove();
        }

        document.getElementById('friendList').appendChild(table);
    });
}


loadCharacterData();
