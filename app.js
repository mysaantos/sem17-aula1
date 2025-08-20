async function fetchWeather(city) {
    const apiKey = '392bb7e28e6d95f8ff470ac2688223b4';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Cidade não encontrada ou erro na API');
        }
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        displayError(error.message);
    }
}


async function axiosWeather(city) {
    const apiKey = '392bb7e28e6d95f8ff470ac2688223b4';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
        const response = await axios.get(url);
        displayWeather(response.data);
    } catch (error) {
        if (error.response) {
            displayError('Erro: ' + (error.response.data.message || 'Cidade não encontrada ou erro na API'));
        } else {
            displayError(error.message);
        }
    }
}

// Função para exibir dados do clima formatados
function displayWeather(data) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <h2>Clima em ${data.name}</h2>
        <p>Temperatura: ${data.main.temp}°C</p>
        <p>Umidade: ${data.main.humidity}%</p>
        <p>Descrição: ${data.weather[0].description}</p>
    `;
    document.getElementById('error').innerHTML = ''; 
}


function displayError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.innerHTML = `<p style="color: red;">Erro: ${message}</p>`;
    document.getElementById('result').innerHTML = ''; 
}


function getWeather() {
    const city = document.getElementById('city').value;
    const method = document.getElementById('method').value;

    if (!city) {
        displayError('Por favor, insira o nome de uma cidade');
        return;
    }

    if (method === 'fetch') {
        fetchWeather(city);
    } else if (method === 'axios') {
        axiosWeather(city);
    }
}