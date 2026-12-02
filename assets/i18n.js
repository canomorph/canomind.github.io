/*
 * CanoMind site dil desteği.
 * Tüm metinler bu dosyada. Yeni metin eklemek için iki dile de anahtar ekleyin.
 * Düz metin: data-i18n="anahtar"   |   HTML içeren metin: data-i18n-html="anahtar"
 * Sayfa başlığı: <body data-page="title_...">
 */
const T = {
  tr: {
    title_index: "CanoMind — Diyagram ve Zihin Haritası Uygulaması",
    title_faq: "SSS — CanoMind",
    title_privacy: "Gizlilik Politikası — CanoMind",
    title_terms: "Hüküm ve Kullanım Koşulları — CanoMind",
    title_about: "Hakkında — CanoMind",

    nav_download: "İndir",
    nav_faq: "SSS",
    nav_privacy: "Gizlilik Politikası",
    nav_terms: "Hüküm ve Kullanım Koşulları",
    nav_about: "Hakkında",

    hero_title: "Fikirlerinizi diyagrama dönüştürün.",
    hero_sub: "Akış şemaları, zihin haritaları ve Gantt planları tek bir masaüstü uygulamada. İnternet gerektirmez.",
    hero_cta: "İndir",
    btn_github: "GitHub'da görüntüle",

    f1_t: "Akış şemaları",
    f1_d: "Visio tarzı şekiller, bağlayıcılar ve hızlı düzenleme.",
    f2_t: "Zihin haritaları",
    f2_d: "XMind benzeri dallanan haritalarla fikirlerinizi düzenleyin.",
    f3_t: "Gantt planlama",
    f3_d: "Görevleri, süreleri ve bağımlılıkları tek ekranda takip edin.",

    shots_title: "Ekran görüntüleri",
    shots_diagram: "Diyagramlar",
    shots_themes: "Temalar",
    shots_files: "Dosya işlemleri",

    platforms_title: "Desteklenen işletim sistemleri ve gereksinimler",
    plat_win: "Windows",
    plat_mac: "macOS",
    plat_linux: "Linux",
    req_win: "Windows 11 (sürüm 26H2 ile derlendi)",
    req_mac: "[macOS sürümünü yazın] · GitHub Actions ile derlenir",
    req_linux: "[Dağıtım ve sürümü yazın] · GitHub Actions ile derlenir",
    req_ram: "[Minimum RAM ve disk alanını yazın]",

    download_title: "Hemen indirin",
    download_sub: "Tüm sürümler ve sürüm notları GitHub'da yayınlanır.",
    dl_win: "Windows için indir",
    dl_mac: "macOS için indir",
    dl_linux: "Linux için indir",

    footer_rights: "© 2026 CanoMind. Tüm hakları saklıdır.",

    faq_h: "Sık Sorulan Sorular",
    faq_html: `
      <details>
        <summary>CanoMind ücretsiz mi?</summary>
        <p>[Ücretlendirme bilgisini buraya yazın.]</p>
      </details>
      <details>
        <summary>Hangi işletim sistemlerini destekliyor?</summary>
        <p>Windows 11, macOS ve Linux. [Desteklenen minimum sürümleri yazın.]</p>
      </details>
      <details>
        <summary>İnternet olmadan çalışır mı?</summary>
        <p>Evet. CanoMind tamamen yerel çalışır. Diyagramlarınızı internet bağlantısı olmadan oluşturabilir ve düzenleyebilirsiniz.</p>
      </details>
      <details>
        <summary>Hesap oluşturmam gerekiyor mu? Senkronizasyon var mı?</summary>
        <p>Hayır. Hesap, oturum açma veya bulut senkronizasyonu özelliği yoktur. Dosyalarınızı kendiniz yedekler ve farklı cihazlara kendiniz taşırsınız.</p>
      </details>
      <details>
        <summary>Dosyalarım nerede saklanıyor?</summary>
        <p>Dosyalarınız yalnızca kendi bilgisayarınızda saklanır. Ayrıntılar için <a href="gizlilik.html">Gizlilik Politikası</a> sayfasına bakın.</p>
      </details>
      <details>
        <summary>macOS "geliştirici doğrulanamadı" uyarısı veriyor, ne yapmalıyım?</summary>
        <p>Uygulamayı Finder'da sağ tıklayıp "Aç" seçeneğini kullanın veya Sistem Ayarları > Gizlilik ve Güvenlik bölümünden izin verin.</p>
      </details>
      <details>
        <summary>Hata bildirebilir veya öneride bulunabilir miyim?</summary>
        <p>Evet. GitHub üzerindeki <a href="https://github.com/canomorph/canomind/issues" target="_blank" rel="noopener">Issues</a> sayfasından bildirebilirsiniz.</p>
      </details>`,

    privacy_h: "Gizlilik Politikası",
    privacy_html: `
      <p>Son güncelleme: [GG.AA.YYYY]</p>
      <h2>1. Genel bakış</h2>
      <p>CanoMind, verilerinizi sizin cihazınızda tutmak üzere tasarlanmıştır. Uygulama internet bağlantısı olmadan çalışır; hesap oluşturma, oturum açma veya bulut senkronizasyonu özelliği yoktur.</p>
      <h2>2. Toplanan veriler</h2>
      <p>CanoMind, kullanıcı verilerini geliştiriciye veya üçüncü kişilere göndermez. Oluşturduğunuz diyagramlar ve dosyalar yalnızca cihazınızda saklanır.</p>
      <h2>3. Üçüncü taraf hizmetler</h2>
      <p>Uygulama analitik, reklam veya çökme raporlama hizmeti kullanmaz.</p>
      <h2>4. Güncellemeler</h2>
      <p>Uygulama kendiliğinden internete bağlanarak güncelleme denetlemez. Yeni sürümler GitHub Releases üzerinden manuel olarak indirilir.</p>
      <h2>5. Veri güvenliği ve haklarınız</h2>
      <p>Verileriniz cihazınızda olduğu için silme işlemini doğrudan kendiniz yaparsınız. Türkiye'de 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki haklarınız saklıdır. Sorularınız için aşağıdaki iletişim adresini kullanabilirsiniz.</p>
      <h2>6. İletişim</h2>
      <p>[E-posta adresinizi buraya yazın]</p>`,

    terms_h: "Hüküm ve Kullanım Koşulları",
    terms_html: `
      <p>Son güncelleme: [GG.AA.YYYY]</p>
      <h2>1. Kabul</h2>
      <p>CanoMind'ı indirerek veya kullanarak bu koşulları kabul etmiş sayılırsınız. Kabul etmiyorsanız uygulamayı kullanmayın.</p>
      <h2>2. Lisans</h2>
      <p>Size, uygulamayı kişisel veya ticari amaçlarla kullanmanız için sınırlı, münhasır olmayan ve devredilemez bir lisans verilir. [Lisans türünü (ör. MIT, kapalı kaynak) buraya yazın.]</p>
      <h2>3. Fikri mülkiyet</h2>
      <p>CanoMind'ın yazılımı, tasarımı ve markası geliştiricisine aittir. Oluşturduğunuz diyagramlar size aittir.</p>
      <h2>4. Kullanım kısıtlamaları</h2>
      <ul>
        <li>Uygulamayı yasa dışı amaçlarla kullanamazsınız.</li>
        <li>Uygulamanın tersine mühendisliğini yapamaz veya kaynak kodunu lisans dışında kullanamazsınız.</li>
      </ul>
      <h2>5. Garanti reddi</h2>
      <p>Uygulama "olduğu gibi" sunulur. Belirli bir amaca uygunluk dahil açık veya zımni hiçbir garanti verilmez.</p>
      <h2>6. Sorumluluğun sınırlandırılması</h2>
      <p>Yasaların izin verdiği ölçüde, uygulamanın kullanımından doğabilecek dolaylı zararlardan geliştirici sorumlu tutulamaz. Verilerinizi düzenli olarak yedekleyin.</p>
      <h2>7. Değişiklikler</h2>
      <p>Bu koşullar zaman zaman güncellenebilir. Güncel sürüm bu sayfada yayınlanır.</p>
      <h2>8. Uygulanacak hukuk ve yetki</h2>
      <p>Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Bu koşullardan doğabilecek uyuşmazlıklarda Türkiye Cumhuriyeti mahkemeleri ve icra daireleri yetkilidir. Tüketici mevzuatından doğan zorunlu haklarınız saklıdır.</p>`,

    about_h: "Hakkında",
    about_html: `
      <p>CanoMind; akış şemaları, zihin haritaları ve Gantt planlarını tek bir masaüstü uygulamada bir araya getirmek için geliştirilmiştir. Hızlı açılması, hafif olması ve internetsiz çalışması öncelikli hedeflerimizdir.</p>
      <p>Uygulama TypeScript ile yazılmıştır.</p>
      <h2>Geliştirici</h2>
      <p>[Adınız veya ekibinizin adı]<br>Türkiye'de geliştiriliyor.<br>[Kısa tanıtım: ne yaptığınız, ilgi alanlarınız.]</p>
      <h2>İletişim</h2>
      <p>E-posta: [adres]<br>GitHub: <a href="https://github.com/canomorph" target="_blank" rel="noopener">github.com/canomorph</a></p>`
  },

  en: {
    title_index: "CanoMind — Diagram & Mind Map App",
    title_faq: "FAQ — CanoMind",
    title_privacy: "Privacy Policy — CanoMind",
    title_terms: "Terms of Use — CanoMind",
    title_about: "About — CanoMind",

    nav_download: "Download",
    nav_faq: "FAQ",
    nav_privacy: "Privacy Policy",
    nav_terms: "Terms of Use",
    nav_about: "About",

    hero_title: "Turn your ideas into diagrams.",
    hero_sub: "Flowcharts, mind maps and Gantt plans in one desktop app. No internet required.",
    hero_cta: "Download",
    btn_github: "View on GitHub",

    f1_t: "Flowcharts",
    f1_d: "Visio-style shapes, connectors and fast editing.",
    f2_t: "Mind maps",
    f2_d: "Organize your ideas with XMind-like branching maps.",
    f3_t: "Gantt planning",
    f3_d: "Track tasks, durations and dependencies on one screen.",

    shots_title: "Screenshots",
    shots_diagram: "Diagrams",
    shots_themes: "Themes",
    shots_files: "File operations",

    platforms_title: "Supported operating systems and requirements",
    plat_win: "Windows",
    plat_mac: "macOS",
    plat_linux: "Linux",
    req_win: "Windows 11 (built with version 26H2)",
    req_mac: "[Enter macOS version] · Built with GitHub Actions",
    req_linux: "[Enter distribution and version] · Built with GitHub Actions",
    req_ram: "[Enter minimum RAM and disk space]",

    download_title: "Download now",
    download_sub: "All versions and release notes are published on GitHub.",
    dl_win: "Download for Windows",
    dl_mac: "Download for macOS",
    dl_linux: "Download for Linux",

    footer_rights: "© 2026 CanoMind. All rights reserved.",

    faq_h: "Frequently Asked Questions",
    faq_html: `
      <details>
        <summary>Is CanoMind free?</summary>
        <p>[Add pricing information here.]</p>
      </details>
      <details>
        <summary>Which operating systems are supported?</summary>
        <p>Windows 11, macOS and Linux. [Enter the minimum supported versions.]</p>
      </details>
      <details>
        <summary>Does it work without an internet connection?</summary>
        <p>Yes. CanoMind runs entirely locally. You can create and edit diagrams without an internet connection.</p>
      </details>
      <details>
        <summary>Do I need an account? Is there sync?</summary>
        <p>No. There are no accounts, sign-in or cloud sync features. You back up your files and move them between devices yourself.</p>
      </details>
      <details>
        <summary>Where are my files stored?</summary>
        <p>Your files are stored only on your own computer. See the <a href="gizlilik.html">Privacy Policy</a> for details.</p>
      </details>
      <details>
        <summary>macOS shows a "developer cannot be verified" warning. What should I do?</summary>
        <p>Right-click the app in Finder and choose "Open", or allow it under System Settings > Privacy & Security.</p>
      </details>
      <details>
        <summary>Can I report a bug or suggest a feature?</summary>
        <p>Yes. Use the <a href="https://github.com/canomorph/canomind/issues" target="_blank" rel="noopener">Issues</a> page on GitHub.</p>
      </details>`,

    privacy_h: "Privacy Policy",
    privacy_html: `
      <p>Last updated: [DD.MM.YYYY]</p>
      <h2>1. Overview</h2>
      <p>CanoMind is designed to keep your data on your device. The app works without an internet connection and has no account, sign-in or cloud sync features.</p>
      <h2>2. Data collection</h2>
      <p>CanoMind does not send user data to the developer or to third parties. The diagrams and files you create are stored only on your device.</p>
      <h2>3. Third-party services</h2>
      <p>The app does not use analytics, advertising or crash reporting services.</p>
      <h2>4. Updates</h2>
      <p>The app does not connect to the internet on its own to check for updates. New versions are downloaded manually from GitHub Releases.</p>
      <h2>5. Security and your rights</h2>
      <p>Because your data stays on your device, you control its deletion. Under Turkish law, your rights under Law No. 6698 on the Protection of Personal Data remain in effect. For questions, contact us using the address below.</p>
      <h2>6. Contact</h2>
      <p>[Add your email address here]</p>`,

    terms_h: "Terms of Use",
    terms_html: `
      <p>Last updated: [DD.MM.YYYY]</p>
      <h2>1. Acceptance</h2>
      <p>By downloading or using CanoMind, you agree to these terms. If you do not agree, do not use the app.</p>
      <h2>2. License</h2>
      <p>You are granted a limited, non-exclusive, non-transferable license to use the app for personal or commercial purposes. [Specify the license type, e.g. MIT or proprietary.]</p>
      <h2>3. Intellectual property</h2>
      <p>The CanoMind software, design and brand belong to its developer. The diagrams you create belong to you.</p>
      <h2>4. Restrictions</h2>
      <ul>
        <li>You may not use the app for unlawful purposes.</li>
        <li>You may not reverse engineer the app or use its source code beyond the license.</li>
      </ul>
      <h2>5. Disclaimer</h2>
      <p>The app is provided "as is", without warranties of any kind, express or implied, including fitness for a particular purpose.</p>
      <h2>6. Limitation of liability</h2>
      <p>To the extent permitted by law, the developer is not liable for indirect damages arising from use of the app. Back up your data regularly.</p>
      <h2>7. Changes</h2>
      <p>These terms may be updated from time to time. The current version is always published on this page.</p>
      <h2>8. Governing law and jurisdiction</h2>
      <p>These terms are governed by the laws of the Republic of Türkiye. Courts and enforcement offices of the Republic of Türkiye have jurisdiction over any dispute arising from these terms. Mandatory consumer rights under Turkish consumer legislation are not affected.</p>`,

    about_h: "About",
    about_html: `
      <p>CanoMind was built to bring flowcharts, mind maps and Gantt plans together in one desktop app. Fast startup, a light footprint and working without an internet connection are our top priorities.</p>
      <p>The app is written in TypeScript.</p>
      <h2>Developer</h2>
      <p>[Your name or team name]<br>Developed in Türkiye.<br>[Short introduction: what you do, your interests.]</p>
      <h2>Contact</h2>
      <p>Email: [address]<br>GitHub: <a href="https://github.com/canomorph" target="_blank" rel="noopener">github.com/canomorph</a></p>`
  }
};

(function () {
  let lang = localStorage.getItem("cm-lang");
  if (lang !== "tr" && lang !== "en") {
    lang = (navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en";
  }

  function apply(l) {
    const d = T[l];
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = d[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const v = d[el.dataset.i18nHtml];
      if (v != null) el.innerHTML = v;
    });
    const page = document.body.dataset.page;
    if (page && d[page]) document.title = d[page];
    document.querySelectorAll("#lang-toggle").forEach(b => {
      b.textContent = l === "tr" ? "EN" : "TR";
      b.setAttribute("aria-label", l === "tr" ? "Switch to English" : "Türkçe'ye geç");
    });
    localStorage.setItem("cm-lang", l);
  }

  apply(lang);

  document.querySelectorAll("#lang-toggle").forEach(b => {
    b.addEventListener("click", () => {
      lang = lang === "tr" ? "en" : "tr";
      apply(lang);
    });
  });
})();
