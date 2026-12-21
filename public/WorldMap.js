async function loadSavedCharacters() {
    await fetch('/api/auth/anonymous', {
        method: 'POST'
    })
    
    var countries = {};

    await fetch('/api/characters')
    .then((result) => result.json())
    .then((resultJson) => {

        resultJson.forEach((character) => {
            // const uuid = character.id;
            // const username = character.name;
            const country = character.country;

            if ( !(country in countries) ){
                countries[country] = 1;
            } else {
                countries[country]++;
            }
        });
    });


    const mapCanvas = document.getElementById("countryChart")

    new Chart(mapCanvas, {
        type: 'bar',
        data: {
            labels: Object.keys(countries),
            datasets:[{
                label: 'Friends by Country',
                data: Object.values(countries)
            }]
        }
    });
}

loadSavedCharacters();