async function sendJsonRequest() {
    const scenarioNumber = document.getElementById('scenarioNumber').value;
    const drillingRate = document.getElementById('drillingRate').value;
    const oilPrice = document.getElementById('oilPrice').value;
    const exchangeRate = document.getElementById('exchangeRate').value;

    // Создание JSON-запроса
    const jsonData = {
        scenarioNumber: Number(scenarioNumber),
        drillingRate: Number(drillingRate),
        oilPrice: Number(oilPrice),
        exchangeRate: Number(exchangeRate)
    };

    try {
        const response = await axios.post("http://localhost:8080/api/model", jsonData, {
            headers: {
            'Content-Type': 'application/json'
            }
        });

        const responseEl = document.getElementById('response');

        if (response.status === 200) {
            responseEl.innerHTML = `<strong>Успех:</strong> Запись успешно добавлена!`;
        } else {
            responseEl.innerHTML = `<strong>Ответ:</strong> ${JSON.stringify(response.data, null, 2)}`;
        }

        responseEl.style.visibility = 'visible'; // Показываем ответ

    } catch (error) {
        const responseEl = document.getElementById('response');

        responseEl.innerHTML = `<strong>Ошибка:</strong> ${error.response?.status || ''} ${error.message}`;
        responseEl.style.visibility = 'visible'; // Показываем ответ
    }
}
