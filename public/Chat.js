function loadUserInfo(){
    const rawSearchUrl = window.location.search;
    const params = new URLSearchParams(rawSearchUrl);

    const id = params.get("id");
    const username = params.get("username");
    const country = params.get("country");

    const userInfo = document.getElementById("userinfo");
    userInfo.textContent = `${username} | ${country}`;

    if (id == undefined){
        alert("User not selected, please back to the lobby and get someone to talk!")
        window.location = "Lobby.html"
    }

    const form = document.getElementById("messageForm");

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const messageText = document.getElementById("messageInput").value.trim();

        console.log(messageText);
        document.getElementById("messageInput").value = "";

        const messageBlock = document.createElement("div");
        messageBlock.textContent = messageText;

        const messagesContainer = document.getElementById("messagesContainer");
        messagesContainer.appendChild(messageBlock);
    });
}

loadUserInfo()

