// Group Policy Modülü
modules.gpo = {
    title: "Group Policy (GPO)",
    icon: "📋",
    color: "#8b5cf6",
    slides: [
        {
            title: "📋 Group Policy Nedir?",
            content: `
                <p>Group Policy, Windows ortamında merkezi yapılandırma ve güvenlik politikaları uygulamak için kullanılır.</p>
                <h3>GPO Avantajları</h3>
                <ul>
                    <li>Merkezi yönetim</li>
                    <li>Tutarlı yapılandırma</li>
                    <li>Güvenlik politikaları</li>
                    <li>Uygulama dağıtımı</li>
                    <li>Masaüstü ayarları</li>
                </ul>
            `
        },
        {
            title: "🔧 GPO Bileşenleri",
            content: `
                <h3>İki Ana Bölüm</h3>
                <table>
                    <tr><th>Bölüm</th><th>Uygulanan</th><th>Örnek</th></tr>
                    <tr><td><strong>Computer Config</strong></td><td>Bilgisayar</td><td>Güvenlik, servisler</td></tr>
                    <tr><td><strong>User Config</strong></td><td>Kullanıcı</td><td>Masaüstü, yazılım</td></tr>
                </table>
                <div class="highlight-box">
                    <strong>İşlem Sırası:</strong> Computer ayarları önce, User ayarları sonra uygulanır.
                </div>
            `
        },
        {
            title: "🛠️ Group Policy Management",
            content: `
                <h3>GPMC - Yönetim Konsolu</h3>
                <p>Tüm GPO işlemleri için merkezi araç.</p>
                <div class="code-block">
                    <code>
<span class="comment"># GPMC'yi aç</span>
<span class="command">gpmc.msc</span>

<span class="comment"># GPO'ları listele</span>
<span class="command">Get-GPO</span> <span class="param">-All</span>

<span class="comment"># GPO oluştur</span>
<span class="command">New-GPO</span> <span class="param">-Name "Güvenlik Politikası"</span>
                    </code>
                </div>
            `
        },
        {
            title: "📌 GPO Oluşturma Adımları",
            content: `
                <h3>Adım Adım</h3>
                <ol>
                    <li>GPMC'yi açın (gpmc.msc)</li>
                    <li>Group Policy Objects'e sağ tıklayın</li>
                    <li>"New" seçin, isim verin</li>
                    <li>GPO'yu düzenleyin (Edit)</li>
                    <li>Bir OU'ya bağlayın (Link)</li>
                </ol>
                <div class="success-box">
                    <strong>💡 İpucu:</strong> Önce test OU'sunda deneyin, sonra production'a alın.
                </div>
            `
        },
        {
            title: "🔗 GPO Bağlama (Linking)",
            content: `
                <p>GPO'lar OU, Domain veya Site'a bağlanabilir.</p>
                <h3>Uygulama Sırası</h3>
                <ol>
                    <li><strong>Local GPO:</strong> Bilgisayarda</li>
                    <li><strong>Site GPO:</strong> AD Site</li>
                    <li><strong>Domain GPO:</strong> Domain geneli</li>
                    <li><strong>OU GPO:</strong> Organizasyon birimi</li>
                </ol>
                <div class="highlight-box">
                    <strong>LSDOU:</strong> Local → Site → Domain → OU sırası
                </div>
            `
        },
        {
            title: "🔐 Yaygın Güvenlik Ayarları",
            content: `
                <h3>Sık Kullanılan Politikalar</h3>
                <ul>
                    <li><strong>Şifre politikası:</strong> Uzunluk, karmaşıklık</li>
                    <li><strong>Hesap kilitleme:</strong> Yanlış deneme sayısı</li>
                    <li><strong>Audit policy:</strong> Olay izleme</li>
                    <li><strong>User rights:</strong> Oturum açma hakları</li>
                    <li><strong>Security options:</strong> Çeşitli güvenlik</li>
                </ul>
                <p>Yol: Computer Config → Policies → Windows Settings → Security Settings</p>
            `
        },
        {
            title: "🖥️ Yaygın Masaüstü Ayarları",
            content: `
                <h3>Kullanıcı Yapılandırmaları</h3>
                <ul>
                    <li><strong>Wallpaper:</strong> Kurumsal arka plan</li>
                    <li><strong>Proxy:</strong> İnternet ayarları</li>
                    <li><strong>Drive mapping:</strong> Ağ sürücüleri</li>
                    <li><strong>Printer:</strong> Yazıcı ataması</li>
                    <li><strong>Restrictions:</strong> Kısıtlamalar</li>
                </ul>
                <p>Yol: User Config → Policies → Administrative Templates</p>
            `
        },
        {
            title: "📦 Yazılım Dağıtımı",
            content: `
                <h3>MSI ile Yazılım Kurulumu</h3>
                <p>GPO ile otomatik yazılım dağıtımı yapabilirsiniz.</p>
                <ol>
                    <li>MSI dosyasını paylaşıma koyun</li>
                    <li>GPO → Software Installation</li>
                    <li>Assign veya Publish seçin</li>
                </ol>
                <table>
                    <tr><th>Yöntem</th><th>Açıklama</th></tr>
                    <tr><td><strong>Assign</strong></td><td>Zorunlu kurulum</td></tr>
                    <tr><td><strong>Publish</strong></td><td>İsteğe bağlı</td></tr>
                </table>
            `
        },
        {
            title: "🔄 GPO Güncelleme",
            content: `
                <h3>Güncelleme Zamanları</h3>
                <ul>
                    <li>Bilgisayar başlangıcında</li>
                    <li>Kullanıcı oturum açtığında</li>
                    <li>Her 90 dakikada (±30 dk)</li>
                    <li>DC'lerde her 5 dakikada</li>
                </ul>
                <h3>Manuel Güncelleme</h3>
                <div class="code-block">
                    <code>
<span class="command">gpupdate /force</span>
<span class="comment"># Veya sadece user/computer</span>
<span class="command">gpupdate /target:computer</span>
<span class="command">gpupdate /target:user</span>
                    </code>
                </div>
            `
        },
        {
            title: "🔍 GPO Troubleshooting",
            content: `
                <h3>Teşhis Araçları</h3>
                <ul>
                    <li><strong>gpresult:</strong> Uygulanan GPO'lar</li>
                    <li><strong>RSOP:</strong> Resultant Set of Policy</li>
                    <li><strong>Event Viewer:</strong> GPO logları</li>
                </ul>
                <div class="code-block">
                    <code>
<span class="comment"># Uygulanan GPO'ları gör</span>
<span class="command">gpresult /r</span>

<span class="comment"># HTML raporu</span>
<span class="command">gpresult /h gporeport.html</span>

<span class="comment"># RSOP</span>
<span class="command">rsop.msc</span>
                    </code>
                </div>
            `
        },
        {
            title: "⚡ GPO Preferences",
            content: `
                <p>Preferences, Policies'den farklı olarak user tarafından değiştirilebilir.</p>
                <h3>Yaygın Kullanımlar</h3>
                <ul>
                    <li>Drive mapping</li>
                    <li>Printer mapping</li>
                    <li>Registry ayarları</li>
                    <li>Scheduled tasks</li>
                    <li>Environment variables</li>
                </ul>
                <div class="highlight-box">
                    <strong>Policies vs Preferences:</strong> Policies zorunlu, Preferences tercihli.
                </div>
            `
        },
        {
            title: "✅ GPO Best Practices",
            content: `
                <h3>Öneriler</h3>
                <ul>
                    <li>🔢 GPO sayısını minimum tutun</li>
                    <li>📝 Açıklayıcı isimler kullanın</li>
                    <li>🧪 Test OU'sunda deneyin</li>
                    <li>📊 Düzenli yedek alın</li>
                    <li>📋 Değişiklikleri belgeleyin</li>
                    <li>🔒 Default policy'leri değiştirmeyin</li>
                </ul>
                <div class="warning-box">
                    <strong>⚠️ Dikkat:</strong> Default Domain Policy sadece şifre politikası için kullanılmalı.
                </div>
            `
        },
        {
            title: "📚 Özet",
            content: `
                <div class="highlight-box">
                    <h3>Bu Modülde Öğrendikleriniz</h3>
                    <ul>
                        <li>Group Policy temelleri</li>
                        <li>GPO oluşturma ve bağlama</li>
                        <li>LSDOU uygulama sırası</li>
                        <li>Güvenlik ve masaüstü ayarları</li>
                        <li>Troubleshooting yöntemleri</li>
                    </ul>
                </div>
            `
        }
    ],
    quiz: [
        { q: "GPO ne anlama gelir?", options: ["General Policy Object", "Group Policy Object", "Global Permission Object", "Gateway Protocol Option"], answer: 1 },
        { q: "LSDOU sırası nedir?", options: ["Local, Site, Domain, OU", "Link, Security, Directory, Object", "Login, Session, Data, Output", "Level, Scope, Domain, Unit"], answer: 0 },
        { q: "gpupdate /force ne yapar?", options: ["GPO siler", "GPO oluşturur", "GPO'yu zorla günceller", "GPO yedekler"], answer: 2 },
        { q: "Computer Config ne zaman uygulanır?", options: ["Oturum açıldığında", "Bilgisayar başlatıldığında", "Kullanıcı isteğinde", "Her saat"], answer: 1 },
        { q: "GPMC neyin kısaltmasıdır?", options: ["Group Policy Management Console", "General Permission Manager Control", "Global Policy Master Console", "Gateway Protocol Management Center"], answer: 0 },
        { q: "Assign ve Publish arasındaki fark?", options: ["Fark yok", "Assign zorunlu, Publish isteğe bağlı", "Publish zorunlu", "Assign kullanıcı, Publish bilgisayar"], answer: 1 },
        { q: "GPO kaç dakikada otomatik güncellenir?", options: ["30", "60", "90", "120"], answer: 2 },
        { q: "gpresult komutu ne gösterir?", options: ["GPO listesi", "Uygulanan GPO'lar", "GPO hataları", "GPO şablonları"], answer: 1 }
    ]
};
