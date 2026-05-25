const API_BASE_URL = 'https://flagsapi.com/';

const Countries = [
    { code: 'US', name: 'United States' },
    { code: 'CA', name: 'Canada' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'FR', name: 'France' },
    { code: 'DE', name: 'Germany' },
    { code: 'JP', name: 'Japan' },
    { code: 'CN', name: 'China' },
    { code: 'IN', name: 'India' },
    { code: 'BR', name: 'Brazil' },
    { code: 'RU', name: 'Russia' },
    { code: 'AU', name: 'Australia' },
    { code: 'IT', name: 'Italy' },
    { code: 'ES', name: 'Spain' },
    { code: 'MX', name: 'Mexico' },
    { code: 'KR', name: 'South Korea' },
    { code: 'SA', name: 'Saudi Arabia' },
    { code: 'ZA', name: 'South Africa' },
    { code: 'NG', name: 'Nigeria' },
    { code: 'AR', name: 'Argentina' },
    { code: 'EG', name: 'Egypt' },
    { code: 'TR', name: 'Turkey' },
    { code: 'IR', name: 'Iran' },
    { code: 'TH', name: 'Thailand' },
    { code: 'ID', name: 'Indonesia' }
];

function getFlag(countryCode) {
    return `${API_BASE_URL}${countryCode}/flat/64.png`;
}

function getCountries() {
    document.getElementById('app').innerHTML = '';
    for (const country of Countries) {
        const flag = getFlag(country.code);
        document.getElementById('app').innerHTML += `<p>${country.name}: <img src="${flag}" alt="${country.name} flag" /></p>`;
    }
}

document.getElementById('fetchButton').addEventListener('click', getCountries);
getCountries();
