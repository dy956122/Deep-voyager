// 機場數據
export const airports = {
    TPE: { code: 'TPE', name: '台北桃園國際機場', city: '台北', country: '台灣' },
    TSA: { code: 'TSA', name: '台北松山機場', city: '台北', country: '台灣' },
    KHH: { code: 'KHH', name: '高雄國際機場', city: '高雄', country: '台灣' },
    RMQ: { code: 'RMQ', name: '台中清泉崗機場', city: '台中', country: '台灣' },
    HKG: { code: 'HKG', name: '香港國際機場', city: '香港', country: '香港' },
    NRT: { code: 'NRT', name: '成田國際機場', city: '東京', country: '日本' },
    HND: { code: 'HND', name: '東京羽田機場', city: '東京', country: '日本' },
    KIX: { code: 'KIX', name: '關西國際機場', city: '大阪', country: '日本' },
    ICN: { code: 'ICN', name: '仁川國際機場', city: '首爾', country: '韓國' },
    PVG: { code: 'PVG', name: '上海浦東國際機場', city: '上海', country: '中國' },
    SIN: { code: 'SIN', name: '新加坡樟宜機場', city: '新加坡', country: '新加坡' },
    BKK: { code: 'BKK', name: '曼谷素萬那普機場', city: '曼谷', country: '泰國' },
    LAX: { code: 'LAX', name: '洛杉磯國際機場', city: '洛杉磯', country: '美國' },
    SFO: { code: 'SFO', name: '舊金山國際機場', city: '舊金山', country: '美國' },
    LHR: { code: 'LHR', name: '倫敦希斯洛機場', city: '倫敦', country: '英國' },
};

export const getAirportByCode = (code) => airports[code] || null;

export const getAllAirports = () => Object.values(airports);
