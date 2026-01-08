// IT Eğitim Platformu - Eğitim İçerikleri

const modules = {
    firewall: {
        title: "Güvenlik Duvarları",
        icon: "🔥",
        color: "#f97316",
        slides: [
            {
                title: "🔥 Güvenlik Duvarı Nedir?",
                content: `
                    <p>Güvenlik duvarı (Firewall), ağ trafiğini izleyen ve kontrol eden bir güvenlik sistemidir.</p>
                    <div class="highlight-box">
                        <strong>Temel Görevler:</strong>
                        <ul>
                            <li>Gelen ve giden ağ trafiğini filtreleme</li>
                            <li>Yetkisiz erişimleri engelleme</li>
                            <li>Ağ güvenliği politikalarını uygulama</li>
                            <li>Saldırı tespit ve önleme</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "🏢 Kurumsal Firewall Markaları",
                content: `
                    <table>
                        <tr><th>Marka</th><th>Özellik</th><th>Kullanım Alanı</th></tr>
                        <tr><td><strong>Sophos</strong></td><td>Kolay yönetim, UTM</td><td>KOBİ ve Kurumsal</td></tr>
                        <tr><td><strong>Fortinet</strong></td><td>Yüksek performans</td><td>Büyük Kurumsal</td></tr>
                        <tr><td><strong>FortiGate</strong></td><td>NGFW özellikleri</td><td>Her ölçek</td></tr>
                    </table>
                    <div class="warning-box">
                        <strong>⚠️ Önemli:</strong> Her marka farklı arayüz ve yapılandırma mantığına sahiptir.
                    </div>
                `
            },
            {
                title: "🔐 Sophos Firewall - Giriş",
                content: `
                    <p>Sophos XG/XGS Firewall, kullanıcı dostu arayüzü ile bilinir.</p>
                    <h3>Varsayılan Erişim Bilgileri</h3>
                    <div class="code-block">
                        <div class="terminal-header">
                            <span class="terminal-dot red"></span>
                            <span class="terminal-dot yellow"></span>
                            <span class="terminal-dot green"></span>
                        </div>
                        <code>
URL: <span class="command">https://172.16.16.16:4444</span>
Kullanıcı: <span class="param">admin</span>
Şifre: <span class="param">admin</span> (ilk kurulumda değiştirilmeli)
                        </code>
                    </div>
                    <div class="warning-box">
                        <strong>⚠️ Güvenlik:</strong> İlk girişte mutlaka şifreyi değiştirin!
                    </div>
                `
            },
            {
                title: "⚙️ Sophos - Temel Ayarlar",
                content: `
                    <h3>Network Yapılandırması</h3>
                    <ul>
                        <li><strong>LAN Zone:</strong> İç ağ trafiği</li>
                        <li><strong>WAN Zone:</strong> İnternet bağlantısı</li>
                        <li><strong>DMZ Zone:</strong> Yarı-güvenli bölge</li>
                    </ul>
                    <h3>Temel Menüler</h3>
                    <ul>
                        <li>🏠 <strong>Dashboard:</strong> Genel durum</li>
                        <li>🔒 <strong>Firewall Rules:</strong> Kural tanımları</li>
                        <li>👥 <strong>Users:</strong> Kullanıcı yönetimi</li>
                        <li>📊 <strong>Reports:</strong> Raporlar</li>
                    </ul>
                `
            },
            {
                title: "📋 Sophos - Firewall Kuralları",
                content: `
                    <p>Firewall kuralları trafiğin izin verilip verilmeyeceğini belirler.</p>
                    <h3>Kural Oluşturma Adımları</h3>
                    <ol>
                        <li>Firewall > Rules menüsüne gidin</li>
                        <li>"Add Rule" butonuna tıklayın</li>
                        <li>Kaynak ve hedef zone seçin</li>
                        <li>Servis/Port belirleyin</li>
                        <li>Action: Allow veya Drop</li>
                    </ol>
                    <div class="success-box">
                        <strong>💡 İpucu:</strong> Kurallar yukarıdan aşağıya işlenir. En spesifik kuralları üste koyun.
                    </div>
                `
            },
            {
                title: "🛡️ Fortinet FortiGate - Giriş",
                content: `
                    <p>FortiGate, dünya genelinde en çok kullanılan NGFW markasıdır.</p>
                    <h3>Varsayılan Erişim</h3>
                    <div class="code-block">
                        <code>
URL: <span class="command">https://192.168.1.99</span>
Kullanıcı: <span class="param">admin</span>
Şifre: <span class="param">(boş)</span> - ilk kurulum
                        </code>
                    </div>
                    <h3>CLI Erişimi</h3>
                    <div class="code-block">
                        <code>
SSH: <span class="command">ssh admin@192.168.1.99</span>
Console: <span class="param">115200 baud rate</span>
                        </code>
                    </div>
                `
            },
            {
                title: "🖥️ FortiGate - Web Arayüzü",
                content: `
                    <h3>Ana Menüler</h3>
                    <ul>
                        <li>📊 <strong>Dashboard:</strong> Anlık izleme</li>
                        <li>🌐 <strong>Network:</strong> Interface, routing</li>
                        <li>📋 <strong>Policy & Objects:</strong> Kurallar</li>
                        <li>🔒 <strong>Security Profiles:</strong> Güvenlik</li>
                        <li>📈 <strong>Log & Report:</strong> Loglar</li>
                        <li>⚙️ <strong>System:</strong> Sistem ayarları</li>
                    </ul>
                    <div class="highlight-box">
                        <strong>FortiOS:</strong> FortiGate'in işletim sistemidir. Güncel tutmak kritiktir.
                    </div>
                `
            },
            {
                title: "🔧 FortiGate - CLI Komutları",
                content: `
                    <h3>Temel CLI Komutları</h3>
                    <div class="code-block">
                        <code>
<span class="comment"># Sistem durumu</span>
<span class="command">get system status</span>

<span class="comment"># Interface listesi</span>
<span class="command">get system interface</span>

<span class="comment"># Routing tablosu</span>
<span class="command">get router info routing-table all</span>

<span class="comment"># Firewall policy</span>
<span class="command">show firewall policy</span>

<span class="comment"># Konfigürasyon kaydet</span>
<span class="command">execute backup config tftp</span>
                        </code>
                    </div>
                `
            },
            {
                title: "📜 FortiGate - Policy Oluşturma",
                content: `
                    <h3>Adım Adım Policy Oluşturma</h3>
                    <ol>
                        <li>Policy & Objects > Firewall Policy</li>
                        <li>Create New seçin</li>
                        <li>Incoming/Outgoing Interface belirle</li>
                        <li>Source/Destination tanımla</li>
                        <li>Service seç (HTTP, HTTPS, vb.)</li>
                        <li>Action: ACCEPT veya DENY</li>
                        <li>Security Profiles ekle (opsiyonel)</li>
                    </ol>
                    <div class="success-box">
                        <strong>✅ Best Practice:</strong> Her policy için açıklayıcı isim kullanın.
                    </div>
                `
            },
            {
                title: "🔐 VPN Yapılandırması",
                content: `
                    <h3>VPN Türleri</h3>
                    <table>
                        <tr><th>Tür</th><th>Kullanım</th></tr>
                        <tr><td><strong>IPSec</strong></td><td>Site-to-Site bağlantı</td></tr>
                        <tr><td><strong>SSL VPN</strong></td><td>Uzaktan erişim</td></tr>
                        <tr><td><strong>PPTP/L2TP</strong></td><td>Legacy sistemler</td></tr>
                    </table>
                    <h3>SSL VPN Ayarları (FortiGate)</h3>
                    <ul>
                        <li>VPN > SSL-VPN Settings</li>
                        <li>Portal ve kullanıcı tanımla</li>
                        <li>IP havuzu belirle</li>
                        <li>Firewall policy oluştur</li>
                    </ul>
                `
            },
            {
                title: "📊 Log ve Monitoring",
                content: `
                    <h3>Log Türleri</h3>
                    <ul>
                        <li><strong>Traffic Log:</strong> Ağ trafiği kayıtları</li>
                        <li><strong>Event Log:</strong> Sistem olayları</li>
                        <li><strong>Security Log:</strong> Güvenlik uyarıları</li>
                    </ul>
                    <h3>Monitoring Araçları</h3>
                    <ul>
                        <li>FortiAnalyzer - Merkezi log yönetimi</li>
                        <li>FortiManager - Çoklu cihaz yönetimi</li>
                        <li>SIEM entegrasyonu</li>
                    </ul>
                    <div class="highlight-box">
                        <strong>💡 İpucu:</strong> Logları düzenli olarak inceleyin ve yedekleyin.
                    </div>
                `
            },
            {
                title: "🛠️ Troubleshooting",
                content: `
                    <h3>Yaygın Sorunlar ve Çözümler</h3>
                    <table>
                        <tr><th>Sorun</th><th>Kontrol</th></tr>
                        <tr><td>İnternet yok</td><td>WAN interface, routing, DNS</td></tr>
                        <tr><td>Erişim engeli</td><td>Firewall rules, logs</td></tr>
                        <tr><td>Yavaş bağlantı</td><td>Bandwidth, QoS ayarları</td></tr>
                        <tr><td>VPN bağlanmıyor</td><td>Sertifikalar, portlar</td></tr>
                    </table>
                    <h3>Teşhis Komutları</h3>
                    <div class="code-block">
                        <code>
<span class="command">diagnose sys session list</span>
<span class="command">diagnose debug flow</span>
<span class="command">execute ping 8.8.8.8</span>
                        </code>
                    </div>
                `
            },
            {
                title: "✅ Best Practices",
                content: `
                    <h3>Güvenlik Önerileri</h3>
                    <ul>
                        <li>🔐 Varsayılan şifreleri mutlaka değiştirin</li>
                        <li>📝 Düzenli yedek alın</li>
                        <li>🔄 Firmware güncel tutun</li>
                        <li>📊 Logları izleyin</li>
                        <li>🔒 En az yetki prensibini uygulayın</li>
                        <li>🌐 Yönetim erişimini kısıtlayın</li>
                    </ul>
                    <div class="success-box">
                        <strong>🎯 Hedef:</strong> Güvenlik ve kullanılabilirlik dengesini koruyun.
                    </div>
                `
            },
            {
                title: "📚 Özet",
                content: `
                    <div class="highlight-box">
                        <h3>Bu Modülde Öğrendikleriniz</h3>
                        <ul>
                            <li>Güvenlik duvarı kavramı ve önemi</li>
                            <li>Sophos ve FortiGate arayüzleri</li>
                            <li>Firewall kuralları oluşturma</li>
                            <li>VPN yapılandırma temelleri</li>
                            <li>Log izleme ve troubleshooting</li>
                        </ul>
                    </div>
                    <p>Şimdi bilgilerinizi quiz ile test edebilirsiniz!</p>
                `
            }
        ],
        quiz: [
            { q: "Firewall'un temel görevi nedir?", options: ["Dosya paylaşımı", "Ağ trafiğini filtreleme", "E-posta gönderme", "Yazıcı yönetimi"], answer: 1 },
            { q: "FortiGate varsayılan admin şifresi nedir?", options: ["admin", "password", "Boş (şifresiz)", "fortinet"], answer: 2 },
            { q: "Sophos web arayüzü hangi portu kullanır?", options: ["80", "443", "4444", "8080"], answer: 2 },
            { q: "Hangi VPN türü Site-to-Site bağlantı için uygundur?", options: ["SSL VPN", "IPSec", "PPTP", "L2TP"], answer: 1 },
            { q: "FortiGate CLI'da sistem durumunu görmek için?", options: ["show status", "get system status", "display system", "view status"], answer: 1 },
            { q: "Firewall kuralları hangi sırayla işlenir?", options: ["Rastgele", "Aşağıdan yukarı", "Yukarıdan aşağı", "Alfabetik"], answer: 2 },
            { q: "DMZ ne anlama gelir?", options: ["Digital Management Zone", "Demilitarized Zone", "Direct Memory Zone", "Data Management Zone"], answer: 1 },
            { q: "FortiOS nedir?", options: ["Bir antivirüs", "FortiGate işletim sistemi", "VPN protokolü", "Log aracı"], answer: 1 },
            { q: "Hangi log türü güvenlik uyarılarını içerir?", options: ["Traffic Log", "Event Log", "Security Log", "System Log"], answer: 2 },
            { q: "SSL VPN genellikle ne için kullanılır?", options: ["Site-to-Site", "Uzaktan erişim", "Dosya transferi", "E-posta"], answer: 1 }
        ]
    }
};

// Diğer modüller ayrı dosyada devam edecek
