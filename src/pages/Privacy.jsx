import { Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Privacy.css';

const Privacy = () => {
    const { t } = useTranslation();

    return (
        <div className="legal-page">
            <div className="container container-md">
                <div className="legal-header">
                    <Shield size={48} />
                    <h1>{t('legal.privacy.title')}</h1>
                    <p className="last-updated">{t('legal.privacy.lastUpdated')}：2026/01/20</p>
                </div>

                <div className="legal-content card">
                    <section>
                        <h2>1. 資訊收集</h2>
                        <p>
                            深航旅遊（以下簡稱「本公司」）非常重視您的隱私權。本隱私權政策說明本公司如何收集、使用、揭露及保護您的個人資訊。
                        </p>
                        <p>我們收集的資訊包括：</p>
                        <ul>
                            <li>個人識別資訊（姓名、電子郵件地址、電話號碼等）</li>
                            <li>訂票資訊（航班詳情、乘客資訊等）</li>
                            <li>付款資訊（信用卡資訊，經加密處理）</li>
                            <li>使用資訊（瀏覽記錄、搜尋偏好等）</li>
                        </ul>
                    </section>

                    <section>
                        <h2>2. 資訊使用</h2>
                        <p>我們使用收集的資訊用於以下目的：</p>
                        <ul>
                            <li>處理您的航班預訂和相關服務</li>
                            <li>向您發送預訂確認和旅行更新</li>
                            <li>改善我們的服務和用戶體驗</li>
                            <li>發送促銷資訊（您可隨時選擇退訂）</li>
                            <li>遵守法律義務和防止詐欺</li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. 資訊共享</h2>
                        <p>
                            我們不會出售您的個人資訊。我們僅在以下情況下共享您的資訊：
                        </p>
                        <ul>
                            <li>與航空公司和旅行服務提供商共享必要的預訂資訊</li>
                            <li>與支付處理商共享付款資訊</li>
                            <li>在法律要求或保護我們的權利時</li>
                            <li>經您明確同意的情況下</li>
                        </ul>
                    </section>

                    <section>
                        <h2>4. 資料安全</h2>
                        <p>
                            我們採用業界標準的安全措施來保護您的個人資訊，包括：
                        </p>
                        <ul>
                            <li>SSL/TLS 加密技術保護數據傳輸</li>
                            <li>安全的服務器和防火牆</li>
                            <li>定期的安全審查和更新</li>
                            <li>員工的隱私和安全培訓</li>
                        </ul>
                    </section>

                    <section>
                        <h2>5. Cookie 使用</h2>
                        <p>
                            我們使用 Cookie 和類似技術來改善您的使用體驗、分析網站流量和個性化內容。您可以通過瀏覽器設置管理 Cookie 偏好。
                        </p>
                    </section>

                    <section>
                        <h2>6. 您的權利</h2>
                        <p>您有權：</p>
                        <ul>
                            <li>訪問您的個人資訊</li>
                            <li>更正不準確的資訊</li>
                            <li>請求刪除您的資訊</li>
                            <li>反對或限制某些處理活動</li>
                            <li>數據可攜性</li>
                        </ul>
                    </section>

                    <section>
                        <h2>7. 兒童隱私</h2>
                        <p>
                            我們的服務不針對 13 歲以下的兒童。我們不會故意收集 13 歲以下兒童的個人資訊。
                        </p>
                    </section>

                    <section>
                        <h2>8. 政策變更</h2>
                        <p>
                            我們可能會不時更新本隱私權政策。重大變更將通過電子郵件或網站公告通知您。
                        </p>
                    </section>

                    <section>
                        <h2>9. 聯絡我們</h2>
                        <p>如對本隱私權政策有任何疑問，請透過以下方式聯繫我們：</p>
                        <ul>
                            <li>電子郵件：privacy@deepvoyager.com</li>
                            <li>電話：+886-2-1234-5678</li>
                            <li>地址：台北市信義區信義路五段7號</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
