async function sendJsonRequest() {
    const responseEl = document.getElementById('response');

    const show = (html) => {
        responseEl.innerHTML = html;
        responseEl.style.visibility = 'visible';
    };

    const jsonData = {
        scenarioNumber: Number(document.getElementById('scenarioNumber').value),
        drillingRate: Number(document.getElementById('drillingRate').value),
        oilPrice: Number(document.getElementById('oilPrice').value),
        exchangeRate: Number(document.getElementById('exchangeRate').value)
    };

    if (Object.values(jsonData).some(v => Number.isNaN(v))) {
        show('<strong>Ошибка:</strong> заполните все поля числовыми значениями');
        return;
    }

    show('Модель выполняется...');

    try {
        const response = await fetch('http://localhost:8080/api/model', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(jsonData)
        });

        const text = await response.text();
        let data;

        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }

        if (response.ok) {
            show('<strong>Успех:</strong> Запись успешно добавлена!');
        } else {
            show(`<strong>Ошибка ${response.status}:</strong> <pre>${JSON.stringify(data, null, 2)}</pre>`);
        }

    } catch (error) {
        show(`<strong>Ошибка сети:</strong> ${error.message}`);
    }
}
