import { FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Terms.css';

const Terms = () => {
    const { t } = useTranslation();

    return (
        <div className="legal-page">
            <div className="container container-md">
                <div className="legal-header">
                    <FileText size={48} />
                    <h1>{t('legal.terms.title')}</h1>
                    <p className="last-updated">{t('legal.terms.lastUpdated')}：2026/01/20</p>
                </div>

                <div className="legal-content card">
                    <section>
                        <h2>1. 服務條款接受</h2>
                        <p>
                            歡迎使用深航旅遊（Deep Voyager）網站。使用本網站即表示您同意遵守以下服務條款。如果您不同意這些條款，請勿使用本網站。
                        </p>
                    </section>

                    <section>
                        <h2>2. 服務說明</h2>
                        <p>
                            本網站提供航班搜尋、預訂及相關旅遊服務資訊。我們盡力確保資訊的準確性，但不保證所有資訊均無誤。
                        </p>
                    </section>

                    <section>
                        <h2>3. 預訂與付款</h2>
                        <ul>
                            <li>用戶必須年滿 18 歲方可進行預訂。</li>
                            <li>所有預訂均視座位供應情況而定。</li>
                            <li>票價可能隨時變動，直至完成付款開票為止。</li>
                            <li>用戶需負責提供準確的乘客資訊。</li>
                        </ul>
                    </section>

                    <section>
                        <h2>4. 取消與退款</h2>
                        <p>
                            機票的取消和退款政策依各航空公司規定而定。部分促銷票價可能無法退改。請在預訂前詳閱相關退改規定。
                        </p>
                    </section>

                    <section>
                        <h2>5. 用戶責任</h2>
                        <p>用戶同意：</p>
                        <ul>
                            <li>不將本網站用於任何非法或未經授權的目的。</li>
                            <li>不干擾或破壞本網站的安全性或正常運作。</li>
                            <li>對其帳戶的所有活動負責。</li>
                        </ul>
                    </section>

                    <section>
                        <h2>6. 智慧財產權</h2>
                        <p>
                            本網站上的所有內容（包括文字、圖像、標誌、軟體等）均為深航旅遊或其授權人的財產，受版權法和國際公約保護。
                        </p>
                    </section>

                    <section>
                        <h2>7. 免責聲明</h2>
                        <p>
                            本網站在「現狀」基礎上提供服務。我們不對服務的中斷、錯誤或數據丟失承擔責任。對因使用本網站而產生的任何直接或間接損害，我們不承擔賠償責任。
                        </p>
                    </section>

                    <section>
                        <h2>8. 適用法律</h2>
                        <p>
                            本服務條款受中華民國法律管轄。任何爭議應提交至台灣台北地方法院進行管轄。
                        </p>
                    </section>

                    <section>
                        <h2>9. 條款修改</h2>
                        <p>
                            我們保留隨時修改本服務條款的權利。修改後的條款一經發布即生效。繼續使用本網站即表示您接受修改後的條款。
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Terms;
