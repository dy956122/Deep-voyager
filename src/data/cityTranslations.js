// City name translations
export const getCityName = (cityCode, language = 'zh-TW') => {
    const cityNames = {
        '東京': { 'zh-TW': '東京', 'zh-CN': '东京', 'en': 'Tokyo', 'ja': '東京', 'ko': '도쿄', 'th': 'โตเกียว', 'vi': 'Tokyo', 'fr': 'Tokyo', 'de': 'Tokio', 'es': 'Tokio' },
        '首爾': { 'zh-TW': '首爾', 'zh-CN': '首尔', 'en': 'Seoul', 'ja': 'ソウル', 'ko': '서울', 'th': 'โซล', 'vi': 'Seoul', 'fr': 'Séoul', 'de': 'Seoul', 'es': 'Seúl' },
        '香港': { 'zh-TW': '香港', 'zh-CN': '香港', 'en': 'Hong Kong', 'ja': '香港', 'ko': '홍콩', 'th': 'ฮ่องกง', 'vi': 'Hồng Kông', 'fr': 'Hong Kong', 'de': 'Hongkong', 'es': 'Hong Kong' },
        '新加坡': { 'zh-TW': '新加坡', 'zh-CN': '新加坡', 'en': 'Singapore', 'ja': 'シンガポール', 'ko': '싱가포르', 'th': 'สิงคโปร์', 'vi': 'Singapore', 'fr': 'Singapour', 'de': 'Singapur', 'es': 'Singapur' },
    };

    return cityNames[cityCode]?.[language] || cityCode;
};
