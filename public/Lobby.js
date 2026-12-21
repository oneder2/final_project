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

        const tableHeadingAvatar = document.createElement('th');
        tableHeadingAvatar.innerHTML = 'Avatar';

        const tableHeadingName = document.createElement('th');
        tableHeadingName.innerHTML = 'Username';
        
        const tableHeadingCountry = document.createElement('th');
        tableHeadingCountry.innerHTML = 'Country';

        const tableHeadingAddButton = document.createElement('th');
        tableHeadingAddButton.innerHTML = 'Add';
        
        tableRow.appendChild(tableHeadingAvatar);
        tableRow.appendChild(tableHeadingName);
        tableRow.appendChild(tableHeadingCountry);
        tableRow.appendChild(tableHeadingAddButton);

        table.appendChild(tableRow);

        // Add Data to the table
        resultJson["results"].forEach((character) => {
            const customerTableRow = document.createElement('tr');
            const customerAvatar = document.createElement('td');
            const customerTableName = document.createElement('td');
            const customerTableCountry = document.createElement('td');
            const customerTableButtonContainer = document.createElement('td');

            const uuid = character.login.uuid;
            const userName = character.login.username;
            const country = character.location.country;
            customerTableCountry.innerHTML = country;

            const customerTableButton = document.createElement('button');
            customerTableButton.textContent = "+"
            customerTableButton.addEventListener('click', async function () {
                  await fetch(`/api/characters`, {
                    method: 'POST',
                    body: JSON.stringify({
                        uuid: uuid,
                        username: userName,
                        country: country,
                    }),
                    headers: {
                    'content-type': 'application/json',
                    },
                }).then((result) => result.json());

                loadSavedCharacters();
            })
            customerTableButtonContainer.appendChild(customerTableButton);
            
            const userChatLink = document.createElement('a');
            userChatLink.innerHTML = userName;
            userChatLink.href = `Chat.html?id=${character.login.uuid}&username=${character.login.username}&country=${character.location.country}`;
            customerTableName.appendChild(userChatLink);

            const userAvatar = document.createElement('canvas');
            userAvatar.height = 32;
            userAvatar.width = 32;
            jdenticon.update(userAvatar, uuid);
            customerAvatar.appendChild(userAvatar);
            
            customerTableRow.appendChild(customerAvatar);
            customerTableRow.appendChild(customerTableName);
            customerTableRow.appendChild(customerTableCountry);
            customerTableRow.appendChild(customerTableButtonContainer);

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
    await fetch('/api/auth/anonymous', {
        method: 'POST'
    })

    await fetch('/api/characters')
    .then((result) => result.json())
    .then((resultJson) => {
        const table = document.createElement('table');
        table.setAttribute('id', 'friendTable');
        const tableRow = document.createElement('tr');

        const tableHeadingAvatar = document.createElement('th');
        tableHeadingAvatar.innerHTML = 'Avatar';

        const tableHeadingName = document.createElement('th');
        tableHeadingName.innerHTML = 'Username';
        
        const tableHeadingCountry = document.createElement('th');
        tableHeadingCountry.innerHTML = 'Country';
        
        tableRow.appendChild(tableHeadingAvatar);
        tableRow.appendChild(tableHeadingName);
        tableRow.appendChild(tableHeadingCountry);

        table.appendChild(tableRow);

        // Add Data to the table
        resultJson.forEach((character) => {
            const customerTableRow = document.createElement('tr');
            const customerTableAvatar = document.createElement('td');
            const customerTableName = document.createElement('td');
            const customerTableCountry = document.createElement('td');

            const uuid = character.id;
            const username = character.name;
            const country = character.country;
            
            customerTableCountry.innerHTML = country;
            
            const userChatLink = document.createElement('a');
            userChatLink.innerHTML = username;
            userChatLink.href = `Chat.html?id=${uuid}&username=${username}&country=${country}`;
            customerTableName.appendChild(userChatLink);

            const userAvatar = document.createElement('canvas');
            userAvatar.height = 32;
            userAvatar.width = 32;
            jdenticon.update(userAvatar, uuid);
            customerTableAvatar.appendChild(userAvatar);
            
            customerTableRow.appendChild(customerTableAvatar);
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
