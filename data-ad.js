// Active Directory Modülü
modules.ad = {
    title: "Active Directory",
    icon: "👥",
    color: "#10b981",
    slides: [
        {
            title: "👥 Active Directory Nedir?",
            content: `
                <p>Active Directory (AD), Microsoft'un dizin hizmetidir. Kullanıcı, bilgisayar ve kaynak yönetimi sağlar.</p>
                <h3>Temel Kavramlar</h3>
                <ul>
                    <li><strong>Domain:</strong> Yönetim birimi</li>
                    <li><strong>Forest:</strong> Domain'lerin toplamı</li>
                    <li><strong>Domain Controller:</strong> AD veritabanını tutan sunucu</li>
                    <li><strong>LDAP:</strong> Dizin erişim protokolü</li>
                </ul>
            `
        },
        {
            title: "🏗️ AD DS Kurulumu",
            content: `
                <h3>PowerShell ile Kurulum</h3>
                <div class="code-block">
                    <code>
<span class="comment"># AD DS rolünü kur</span>
<span class="command">Install-WindowsFeature</span> <span class="param">-Name AD-Domain-Services -IncludeManagementTools</span>

<span class="comment"># Yeni forest oluştur</span>
<span class="command">Install-ADDSForest</span> <span class="param">-DomainName "sirket.local" -DomainNetbiosName "SIRKET" -InstallDns</span>
                    </code>
                </div>
                <div class="warning-box">
                    <strong>⚠️ Dikkat:</strong> Kurulum sonrası sunucu otomatik restart olur.
                </div>
            `
        },
        {
            title: "👤 Kullanıcı Yönetimi",
            content: `
                <h3>Kullanıcı Oluşturma</h3>
                <div class="code-block">
                    <code>
<span class="comment"># Yeni kullanıcı oluştur</span>
<span class="command">New-ADUser</span> <span class="param">-Name "Ahmet Yılmaz" -SamAccountName "ayilmaz" -UserPrincipalName "ayilmaz@sirket.local" -Enabled $true -AccountPassword (ConvertTo-SecureString "Sifre123!" -AsPlainText -Force)</span>

<span class="comment"># Kullanıcıları listele</span>
<span class="command">Get-ADUser</span> <span class="param">-Filter * -Properties *</span>
                    </code>
                </div>
            `
        },
        {
            title: "👥 Grup Yönetimi",
            content: `
                <h3>Grup Türleri</h3>
                <table>
                    <tr><th>Tür</th><th>Kapsam</th><th>Kullanım</th></tr>
                    <tr><td><strong>Domain Local</strong></td><td>Tek domain</td><td>Kaynak erişimi</td></tr>
                    <tr><td><strong>Global</strong></td><td>Forest geneli</td><td>Kullanıcı grupları</td></tr>
                    <tr><td><strong>Universal</strong></td><td>Tüm forest</td><td>Cross-domain</td></tr>
                </table>
                <div class="code-block">
                    <code>
<span class="command">New-ADGroup</span> <span class="param">-Name "IT_Ekip" -GroupScope Global -GroupCategory Security</span>
<span class="command">Add-ADGroupMember</span> <span class="param">-Identity "IT_Ekip" -Members "ayilmaz"</span>
                    </code>
                </div>
            `
        },
        {
            title: "📁 Organizational Unit (OU)",
            content: `
                <p>OU'lar, AD nesnelerini organize etmek için kullanılır.</p>
                <h3>OU Yapısı Örneği</h3>
                <ul>
                    <li>📁 sirket.local
                        <ul>
                            <li>📁 Kullanicilar</li>
                            <li>📁 Bilgisayarlar</li>
                            <li>📁 Sunucular</li>
                            <li>📁 Gruplar</li>
                        </ul>
                    </li>
                </ul>
                <div class="code-block">
                    <code>
<span class="command">New-ADOrganizationalUnit</span> <span class="param">-Name "Kullanicilar" -Path "DC=sirket,DC=local"</span>
                    </code>
                </div>
            `
        },
        {
            title: "🖥️ Bilgisayar Hesapları",
            content: `
                <h3>Domain'e Katılım</h3>
                <div class="code-block">
                    <code>
<span class="comment"># PowerShell ile domain'e katıl</span>
<span class="command">Add-Computer</span> <span class="param">-DomainName "sirket.local" -Credential (Get-Credential) -Restart</span>

<span class="comment"># Bilgisayarları listele</span>
<span class="command">Get-ADComputer</span> <span class="param">-Filter * -Properties *</span>
                    </code>
                </div>
                <div class="success-box">
                    <strong>💡 İpucu:</strong> Bilgisayarları da OU'lara taşıyarak düzenli tutun.
                </div>
            `
        },
        {
            title: "🔐 Şifre Politikaları",
            content: `
                <h3>Default Domain Policy Ayarları</h3>
                <ul>
                    <li><strong>Minimum uzunluk:</strong> 7 karakter</li>
                    <li><strong>Karmaşıklık:</strong> Büyük, küçük, rakam, özel</li>
                    <li><strong>Geçerlilik:</strong> 42 gün</li>
                    <li><strong>Geçmiş:</strong> Son 24 şifre</li>
                </ul>
                <div class="code-block">
                    <code>
<span class="comment"># Şifre politikasını görüntüle</span>
<span class="command">Get-ADDefaultDomainPasswordPolicy</span>
                    </code>
                </div>
            `
        },
        {
            title: "🔄 Replikasyon",
            content: `
                <p>Birden fazla DC arasında veri senkronizasyonu sağlar.</p>
                <h3>Replikasyon Kontrolü</h3>
                <div class="code-block">
                    <code>
<span class="comment"># Replikasyon durumu</span>
<span class="command">repadmin /replsummary</span>

<span class="comment"># Site'ları listele</span>
<span class="command">Get-ADReplicationSite</span> <span class="param">-Filter *</span>

<span class="comment"># Manuel replikasyon</span>
<span class="command">repadmin /syncall</span>
                    </code>
                </div>
            `
        },
        {
            title: "🛡️ AD Güvenliği",
            content: `
                <h3>Güvenlik Önerileri</h3>
                <ul>
                    <li>🔐 Güçlü şifre politikası uygulayın</li>
                    <li>👤 Ayrıcalıklı hesapları koruyun</li>
                    <li>📊 Düzenli denetim yapın</li>
                    <li>🔒 LAPS kullanın (Local Admin Password)</li>
                    <li>🛡️ Fine-Grained Password Policy</li>
                </ul>
                <div class="warning-box">
                    <strong>⚠️ Kritik:</strong> Domain Admin hesabını günlük işlerde kullanmayın!
                </div>
            `
        },
        {
            title: "📊 AD Araçları",
            content: `
                <h3>Yönetim Araçları</h3>
                <ul>
                    <li><strong>ADUC:</strong> Active Directory Users and Computers</li>
                    <li><strong>ADSI Edit:</strong> Düşük seviye düzenleme</li>
                    <li><strong>AD Admin Center:</strong> Modern arayüz</li>
                    <li><strong>PowerShell:</strong> Otomasyon</li>
                </ul>
                <div class="highlight-box">
                    <strong>💡 İpucu:</strong> PowerShell ile toplu işlemler çok daha hızlıdır.
                </div>
            `
        },
        {
            title: "📚 Özet",
            content: `
                <div class="highlight-box">
                    <h3>Bu Modülde Öğrendikleriniz</h3>
                    <ul>
                        <li>Active Directory temelleri</li>
                        <li>Kullanıcı ve grup yönetimi</li>
                        <li>OU yapısı ve organizasyon</li>
                        <li>Şifre politikaları</li>
                        <li>Replikasyon ve güvenlik</li>
                    </ul>
                </div>
            `
        }
    ],
    quiz: [
        { q: "Active Directory ne tür bir hizmettir?", options: ["Web servisi", "Dizin hizmeti", "Veritabanı", "Mail servisi"], answer: 1 },
        { q: "Domain Controller (DC) ne işe yarar?", options: ["Web barındırma", "AD veritabanını tutar", "DNS yönetimi", "Dosya paylaşımı"], answer: 1 },
        { q: "LDAP neyin kısaltmasıdır?", options: ["Local Directory Access Protocol", "Lightweight Directory Access Protocol", "Linux Directory Admin Panel", "Large Data Access Point"], answer: 1 },
        { q: "OU ne anlama gelir?", options: ["Organizational Unit", "Operating User", "Online Utility", "Open Update"], answer: 0 },
        { q: "Global grup kapsamı nedir?", options: ["Tek domain", "Forest geneli", "Tek OU", "Internet geneli"], answer: 1 },
        { q: "Varsayılan minimum şifre uzunluğu kaçtır?", options: ["5", "6", "7", "8"], answer: 2 },
        { q: "Replikasyon ne sağlar?", options: ["Yedekleme", "DC'ler arası senkronizasyon", "Kullanıcı yönetimi", "Grup oluşturma"], answer: 1 },
        { q: "ADUC neyin kısaltmasıdır?", options: ["Active Directory User Control", "Active Directory Users and Computers", "Admin Directory Utility Console", "Advanced Domain User Center"], answer: 1 },
        { q: "Forest nedir?", options: ["Tek domain", "Domain'lerin toplamı", "Bilgisayar grubu", "Kullanıcı grubu"], answer: 1 },
        { q: "Domain'e katılım için hangi komut kullanılır?", options: ["Join-Domain", "Add-Computer", "Connect-AD", "Enter-Domain"], answer: 1 }
    ]
};
