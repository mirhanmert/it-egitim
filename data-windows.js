// Windows Server Modülü
modules.windows = {
    title: "Windows Sunucu Servisleri",
    icon: "🖥️",
    color: "#3b82f6",
    slides: [
        {
            title: "🖥️ Windows Server Nedir?",
            content: `
                <p>Windows Server, Microsoft'un kurumsal sunucu işletim sistemidir.</p>
                <h3>Güncel Sürümler</h3>
                <ul>
                    <li>Windows Server 2022 (En güncel)</li>
                    <li>Windows Server 2019</li>
                    <li>Windows Server 2016</li>
                </ul>
                <div class="highlight-box">
                    <strong>Sunucu Rolleri:</strong> DNS, DHCP, File Server, Web Server (IIS), Active Directory ve daha fazlası.
                </div>
            `
        },
        {
            title: "🌐 DNS Servisi",
            content: `
                <p>DNS (Domain Name System), alan adlarını IP adreslerine çevirir.</p>
                <h3>DNS Kayıt Türleri</h3>
                <table>
                    <tr><th>Kayıt</th><th>Açıklama</th></tr>
                    <tr><td><strong>A</strong></td><td>İsim → IPv4</td></tr>
                    <tr><td><strong>AAAA</strong></td><td>İsim → IPv6</td></tr>
                    <tr><td><strong>CNAME</strong></td><td>Alias (takma ad)</td></tr>
                    <tr><td><strong>MX</strong></td><td>Mail sunucusu</td></tr>
                    <tr><td><strong>PTR</strong></td><td>Reverse lookup</td></tr>
                </table>
            `
        },
        {
            title: "⚙️ DNS Kurulumu",
            content: `
                <h3>PowerShell ile DNS Kurulumu</h3>
                <div class="code-block">
                    <code>
<span class="comment"># DNS rolünü kur</span>
<span class="command">Install-WindowsFeature</span> <span class="param">-Name DNS -IncludeManagementTools</span>

<span class="comment"># Zone oluştur</span>
<span class="command">Add-DnsServerPrimaryZone</span> <span class="param">-Name "sirket.local" -ZoneFile "sirket.local.dns"</span>

<span class="comment"># A kaydı ekle</span>
<span class="command">Add-DnsServerResourceRecordA</span> <span class="param">-Name "server1" -ZoneName "sirket.local" -IPv4Address "192.168.1.10"</span>
                    </code>
                </div>
            `
        },
        {
            title: "📡 DHCP Servisi",
            content: `
                <p>DHCP, ağdaki cihazlara otomatik IP adresi dağıtır.</p>
                <h3>DHCP Bileşenleri</h3>
                <ul>
                    <li><strong>Scope:</strong> IP aralığı tanımı</li>
                    <li><strong>Lease:</strong> IP kiralama süresi</li>
                    <li><strong>Reservation:</strong> Sabit IP ataması</li>
                    <li><strong>Options:</strong> Gateway, DNS ayarları</li>
                </ul>
                <div class="success-box">
                    <strong>💡 İpucu:</strong> Kritik sunuculara reservation yapın.
                </div>
            `
        },
        {
            title: "⚙️ DHCP Kurulum ve Yapılandırma",
            content: `
                <h3>PowerShell Komutları</h3>
                <div class="code-block">
                    <code>
<span class="comment"># DHCP rolünü kur</span>
<span class="command">Install-WindowsFeature</span> <span class="param">-Name DHCP -IncludeManagementTools</span>

<span class="comment"># Scope oluştur</span>
<span class="command">Add-DhcpServerv4Scope</span> <span class="param">-Name "LAN" -StartRange 192.168.1.100 -EndRange 192.168.1.200 -SubnetMask 255.255.255.0</span>

<span class="comment"># Default Gateway ayarla</span>
<span class="command">Set-DhcpServerv4OptionValue</span> <span class="param">-Router 192.168.1.1</span>
                    </code>
                </div>
            `
        },
        {
            title: "🌍 IIS - Web Sunucusu",
            content: `
                <p>IIS (Internet Information Services), Microsoft'un web sunucusudur.</p>
                <h3>IIS Özellikleri</h3>
                <ul>
                    <li>Web sitesi barındırma</li>
                    <li>ASP.NET uygulamaları</li>
                    <li>FTP servisi</li>
                    <li>SSL/TLS desteği</li>
                </ul>
                <h3>Kurulum</h3>
                <div class="code-block">
                    <code>
<span class="command">Install-WindowsFeature</span> <span class="param">-Name Web-Server -IncludeManagementTools</span>
                    </code>
                </div>
            `
        },
        {
            title: "📁 File Server",
            content: `
                <p>Dosya paylaşımı ve merkezi depolama sağlar.</p>
                <h3>Paylaşım Oluşturma</h3>
                <div class="code-block">
                    <code>
<span class="comment"># Klasör oluştur ve paylaş</span>
<span class="command">New-Item</span> <span class="param">-Path "C:\\Paylaşım" -ItemType Directory</span>
<span class="command">New-SmbShare</span> <span class="param">-Name "Ortak" -Path "C:\\Paylaşım" -FullAccess "Everyone"</span>
                    </code>
                </div>
                <h3>NTFS vs Share İzinleri</h3>
                <ul>
                    <li><strong>NTFS:</strong> Dosya sistemi düzeyinde</li>
                    <li><strong>Share:</strong> Ağ erişimi düzeyinde</li>
                    <li>En kısıtlayıcı izin geçerlidir</li>
                </ul>
            `
        },
        {
            title: "🖨️ Print Server",
            content: `
                <p>Merkezi yazıcı yönetimi sağlar.</p>
                <h3>Avantajları</h3>
                <ul>
                    <li>Tek noktadan yazıcı yönetimi</li>
                    <li>Yazıcı sürücüsü dağıtımı</li>
                    <li>Yazdırma kuyruğu izleme</li>
                    <li>Kota ve log tutma</li>
                </ul>
                <div class="code-block">
                    <code>
<span class="command">Install-WindowsFeature</span> <span class="param">-Name Print-Server -IncludeManagementTools</span>
                    </code>
                </div>
            `
        },
        {
            title: "💾 Windows Server Backup",
            content: `
                <p>Veri yedekleme ve kurtarma için kritik öneme sahiptir.</p>
                <h3>Yedekleme Türleri</h3>
                <ul>
                    <li><strong>Full Backup:</strong> Tam yedek</li>
                    <li><strong>Incremental:</strong> Değişenler</li>
                    <li><strong>System State:</strong> AD, Registry</li>
                </ul>
                <div class="warning-box">
                    <strong>⚠️ Kural 3-2-1:</strong> 3 kopya, 2 farklı medya, 1 offsite
                </div>
            `
        },
        {
            title: "📊 Performans İzleme",
            content: `
                <h3>Araçlar</h3>
                <ul>
                    <li><strong>Task Manager:</strong> Anlık izleme</li>
                    <li><strong>Resource Monitor:</strong> Detaylı analiz</li>
                    <li><strong>Performance Monitor:</strong> Trend analizi</li>
                    <li><strong>Event Viewer:</strong> Log inceleme</li>
                </ul>
                <h3>Kritik Metrikler</h3>
                <ul>
                    <li>CPU kullanımı</li>
                    <li>RAM kullanımı</li>
                    <li>Disk I/O</li>
                    <li>Network throughput</li>
                </ul>
            `
        },
        {
            title: "🔧 Uzaktan Yönetim",
            content: `
                <h3>Yönetim Araçları</h3>
                <ul>
                    <li><strong>RDP:</strong> Remote Desktop</li>
                    <li><strong>PowerShell Remoting:</strong> Script çalıştırma</li>
                    <li><strong>Server Manager:</strong> GUI yönetim</li>
                    <li><strong>Windows Admin Center:</strong> Web tabanlı</li>
                </ul>
                <div class="code-block">
                    <code>
<span class="comment"># PowerShell remoting etkinleştir</span>
<span class="command">Enable-PSRemoting</span> <span class="param">-Force</span>

<span class="comment"># Uzak sunucuya bağlan</span>
<span class="command">Enter-PSSession</span> <span class="param">-ComputerName Server01</span>
                    </code>
                </div>
            `
        },
        {
            title: "📚 Özet",
            content: `
                <div class="highlight-box">
                    <h3>Bu Modülde Öğrendikleriniz</h3>
                    <ul>
                        <li>DNS yapılandırması</li>
                        <li>DHCP kurulumu ve scope yönetimi</li>
                        <li>IIS web sunucusu</li>
                        <li>File Server ve paylaşım</li>
                        <li>Yedekleme ve izleme</li>
                    </ul>
                </div>
            `
        }
    ],
    quiz: [
        { q: "DNS hangi görevi yapar?", options: ["IP dağıtır", "Alan adını IP'ye çevirir", "Dosya paylaşır", "Yazıcı yönetir"], answer: 1 },
        { q: "A kaydı ne işe yarar?", options: ["Mail sunucu", "İsim → IPv4", "Alias", "Reverse lookup"], answer: 1 },
        { q: "DHCP Scope nedir?", options: ["DNS bölgesi", "IP aralığı tanımı", "Yazıcı kuyruğu", "Dosya paylaşımı"], answer: 1 },
        { q: "DHCP Reservation ne sağlar?", options: ["Dinamik IP", "Sabit IP ataması", "DNS kaydı", "Yazıcı paylaşımı"], answer: 1 },
        { q: "IIS neyin kısaltmasıdır?", options: ["Internet Information Services", "Internal IP System", "Integrated Internet Server", "Internet Install Service"], answer: 0 },
        { q: "NTFS ve Share izinlerinde hangisi geçerlidir?", options: ["NTFS", "Share", "En kısıtlayıcı", "İkisi de"], answer: 2 },
        { q: "3-2-1 yedekleme kuralı nedir?", options: ["3 sunucu, 2 disk, 1 tape", "3 kopya, 2 medya, 1 offsite", "3 gün, 2 hafta, 1 ay", "3 full, 2 inc, 1 diff"], answer: 1 },
        { q: "PowerShell Remoting için hangi komut kullanılır?", options: ["Start-Remote", "Enable-PSRemoting", "Connect-Server", "Open-Session"], answer: 1 },
        { q: "MX kaydı ne için kullanılır?", options: ["Web sunucu", "FTP sunucu", "Mail sunucu", "DNS sunucu"], answer: 2 },
        { q: "Event Viewer ne işe yarar?", options: ["Performans izleme", "Log inceleme", "Disk yönetimi", "Kullanıcı yönetimi"], answer: 1 }
    ]
};
