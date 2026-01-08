// Ekstra Bilgiler Modülü
modules.extras = {
    title: "Ekstra Bilgiler & İpuçları",
    icon: "💡",
    color: "#ec4899",
    slides: [
        {
            title: "💡 Yararlı Kısayollar",
            content: `
                <h3>Windows Klavye Kısayolları</h3>
                <table>
                    <tr><th>Kısayol</th><th>İşlev</th></tr>
                    <tr><td><strong>Win + R</strong></td><td>Çalıştır penceresi</td></tr>
                    <tr><td><strong>Win + X</strong></td><td>Hızlı erişim menüsü</td></tr>
                    <tr><td><strong>Win + I</strong></td><td>Ayarlar</td></tr>
                    <tr><td><strong>Ctrl + Shift + Esc</strong></td><td>Görev Yöneticisi</td></tr>
                </table>
                <h3>Sık Kullanılan Komutlar</h3>
                <div class="code-block">
                    <code>
<span class="command">mmc</span> - Microsoft Management Console
<span class="command">services.msc</span> - Servisler
<span class="command">compmgmt.msc</span> - Bilgisayar Yönetimi
<span class="command">devmgmt.msc</span> - Aygıt Yöneticisi
                    </code>
                </div>
            `
        },
        {
            title: "🔧 Temel Ağ Komutları",
            content: `
                <h3>CMD / PowerShell</h3>
                <div class="code-block">
                    <code>
<span class="comment"># IP bilgilerini göster</span>
<span class="command">ipconfig /all</span>

<span class="comment"># DNS önbelleğini temizle</span>
<span class="command">ipconfig /flushdns</span>

<span class="comment"># Ping testi</span>
<span class="command">ping google.com</span>

<span class="comment"># Yol izleme</span>
<span class="command">tracert google.com</span>

<span class="comment"># Port kontrolü</span>
<span class="command">netstat -an</span>

<span class="comment"># DNS sorgusu</span>
<span class="command">nslookup sirket.local</span>
                    </code>
                </div>
            `
        },
        {
            title: "🔐 Varsayılan Portlar",
            content: `
                <h3>Bilmeniz Gereken Portlar</h3>
                <table>
                    <tr><th>Port</th><th>Protokol</th><th>Servis</th></tr>
                    <tr><td><strong>21</strong></td><td>TCP</td><td>FTP</td></tr>
                    <tr><td><strong>22</strong></td><td>TCP</td><td>SSH</td></tr>
                    <tr><td><strong>23</strong></td><td>TCP</td><td>Telnet</td></tr>
                    <tr><td><strong>25</strong></td><td>TCP</td><td>SMTP</td></tr>
                    <tr><td><strong>53</strong></td><td>TCP/UDP</td><td>DNS</td></tr>
                    <tr><td><strong>67/68</strong></td><td>UDP</td><td>DHCP</td></tr>
                    <tr><td><strong>80</strong></td><td>TCP</td><td>HTTP</td></tr>
                    <tr><td><strong>443</strong></td><td>TCP</td><td>HTTPS</td></tr>
                    <tr><td><strong>389</strong></td><td>TCP</td><td>LDAP</td></tr>
                    <tr><td><strong>636</strong></td><td>TCP</td><td>LDAPS</td></tr>
                    <tr><td><strong>3389</strong></td><td>TCP</td><td>RDP</td></tr>
                </table>
            `
        },
        {
            title: "📋 Firewall Varsayılan Bilgileri",
            content: `
                <h3>Marka Bazlı Erişim Bilgileri</h3>
                <table>
                    <tr><th>Marka</th><th>Varsayılan IP</th><th>Kullanıcı</th><th>Şifre</th></tr>
                    <tr><td><strong>Sophos XG</strong></td><td>172.16.16.16:4444</td><td>admin</td><td>admin</td></tr>
                    <tr><td><strong>FortiGate</strong></td><td>192.168.1.99</td><td>admin</td><td>(boş)</td></tr>
                    <tr><td><strong>Palo Alto</strong></td><td>192.168.1.1</td><td>admin</td><td>admin</td></tr>
                    <tr><td><strong>pfSense</strong></td><td>192.168.1.1</td><td>admin</td><td>pfsense</td></tr>
                    <tr><td><strong>Cisco ASA</strong></td><td>192.168.1.1</td><td>cisco</td><td>cisco</td></tr>
                </table>
                <div class="warning-box">
                    <strong>⚠️ Güvenlik:</strong> Bu bilgiler sadece ilk kurulum içindir. Mutlaka değiştirin!
                </div>
            `
        },
        {
            title: "🖥️ Sunucu Varsayılan Bilgileri",
            content: `
                <h3>Yaygın Sistemler</h3>
                <table>
                    <tr><th>Sistem</th><th>Kullanıcı</th><th>Şifre</th></tr>
                    <tr><td><strong>Windows Server</strong></td><td>Administrator</td><td>(kurulumda belirlenir)</td></tr>
                    <tr><td><strong>VMware ESXi</strong></td><td>root</td><td>(kurulumda belirlenir)</td></tr>
                    <tr><td><strong>Proxmox</strong></td><td>root</td><td>(kurulumda belirlenir)</td></tr>
                    <tr><td><strong>Ubuntu Server</strong></td><td>ubuntu</td><td>(kurulumda belirlenir)</td></tr>
                    <tr><td><strong>CentOS/RHEL</strong></td><td>root</td><td>(kurulumda belirlenir)</td></tr>
                </table>
                <h3>iDRAC / iLO Varsayılanları</h3>
                <table>
                    <tr><th>Marka</th><th>Kullanıcı</th><th>Şifre</th></tr>
                    <tr><td><strong>Dell iDRAC</strong></td><td>root</td><td>calvin</td></tr>
                    <tr><td><strong>HP iLO</strong></td><td>Administrator</td><td>(etiket üzerinde)</td></tr>
                </table>
            `
        },
        {
            title: "📊 Faydalı PowerShell Komutları",
            content: `
                <h3>Sistem Bilgisi</h3>
                <div class="code-block">
                    <code>
<span class="comment"># Sistem bilgisi</span>
<span class="command">Get-ComputerInfo</span>

<span class="comment"># Disk kullanımı</span>
<span class="command">Get-PSDrive</span>

<span class="comment"># Servis durumu</span>
<span class="command">Get-Service | Where Status -eq "Running"</span>

<span class="comment"># Event log</span>
<span class="command">Get-EventLog -LogName System -Newest 50</span>

<span class="comment"># Yüklü yazılımlar</span>
<span class="command">Get-WmiObject -Class Win32_Product</span>
                    </code>
                </div>
            `
        },
        {
            title: "🔒 Güvenlik Kontrol Listesi",
            content: `
                <h3>Sunucu Güvenlik Adımları</h3>
                <ul>
                    <li>✅ Varsayılan şifreleri değiştir</li>
                    <li>✅ Gereksiz servisleri kapat</li>
                    <li>✅ Windows Update'i etkinleştir</li>
                    <li>✅ Firewall kurallarını yapılandır</li>
                    <li>✅ Antivirüs/EDR yükle</li>
                    <li>✅ Yedekleme planı oluştur</li>
                    <li>✅ Log toplama yapılandır</li>
                    <li>✅ Kullanıcı yetkilendirmesini gözden geçir</li>
                </ul>
                <div class="success-box">
                    <strong>💡 İpucu:</strong> Bu listeyi her yeni sunucu kurulumunda takip edin.
                </div>
            `
        },
        {
            title: "🌐 Subnet Hesaplama",
            content: `
                <h3>Yaygın Subnet'ler</h3>
                <table>
                    <tr><th>CIDR</th><th>Subnet Mask</th><th>Host Sayısı</th></tr>
                    <tr><td>/24</td><td>255.255.255.0</td><td>254</td></tr>
                    <tr><td>/25</td><td>255.255.255.128</td><td>126</td></tr>
                    <tr><td>/26</td><td>255.255.255.192</td><td>62</td></tr>
                    <tr><td>/27</td><td>255.255.255.224</td><td>30</td></tr>
                    <tr><td>/28</td><td>255.255.255.240</td><td>14</td></tr>
                    <tr><td>/29</td><td>255.255.255.248</td><td>6</td></tr>
                    <tr><td>/30</td><td>255.255.255.252</td><td>2</td></tr>
                </table>
                <div class="highlight-box">
                    <strong>Formül:</strong> Host sayısı = 2^(32-CIDR) - 2
                </div>
            `
        },
        {
            title: "📱 Uzaktan Yönetim Araçları",
            content: `
                <h3>Önerilen Araçlar</h3>
                <ul>
                    <li><strong>RDP:</strong> Windows uzak masaüstü</li>
                    <li><strong>SSH:</strong> Linux/Network cihazları</li>
                    <li><strong>TeamViewer:</strong> Hızlı destek</li>
                    <li><strong>AnyDesk:</strong> Alternatif uzak erişim</li>
                    <li><strong>Putty:</strong> SSH/Telnet client</li>
                    <li><strong>WinSCP:</strong> Güvenli dosya transferi</li>
                    <li><strong>mRemoteNG:</strong> Çoklu bağlantı yönetimi</li>
                </ul>
                <div class="success-box">
                    <strong>💡 Öneri:</strong> mRemoteNG ile tüm bağlantılarınızı tek yerden yönetin.
                </div>
            `
        },
        {
            title: "📚 Özet & Kaynaklar",
            content: `
                <div class="highlight-box">
                    <h3>Öğrenme Kaynakları</h3>
                    <ul>
                        <li>Microsoft Learn (learn.microsoft.com)</li>
                        <li>Fortinet Training (training.fortinet.com)</li>
                        <li>Sophos Community</li>
                        <li>YouTube - IT Pro TV</li>
                        <li>Reddit - r/sysadmin</li>
                    </ul>
                </div>
                <h3>Sertifikasyonlar</h3>
                <ul>
                    <li><strong>Microsoft:</strong> AZ-800, AZ-801</li>
                    <li><strong>Fortinet:</strong> NSE 4, NSE 5</li>
                    <li><strong>CompTIA:</strong> Network+, Security+</li>
                </ul>
            `
        }
    ],
    quiz: [
        { q: "DNS servisi hangi portu kullanır?", options: ["21", "53", "80", "443"], answer: 1 },
        { q: "RDP varsayılan portu nedir?", options: ["22", "443", "3389", "8080"], answer: 2 },
        { q: "DHCP hangi portları kullanır?", options: ["53/54", "67/68", "80/443", "21/22"], answer: 1 },
        { q: "Dell iDRAC varsayılan şifresi?", options: ["admin", "password", "calvin", "root"], answer: 2 },
        { q: "ipconfig /flushdns ne yapar?", options: ["IP yeniler", "DNS cache temizler", "Ağı kapatır", "Ping atar"], answer: 1 },
        { q: "/24 subnet'te kaç host olabilir?", options: ["126", "254", "510", "1022"], answer: 1 },
        { q: "SSH hangi portu kullanır?", options: ["21", "22", "23", "25"], answer: 1 },
        { q: "HTTPS hangi portu kullanır?", options: ["80", "8080", "443", "8443"], answer: 2 }
    ]
};
