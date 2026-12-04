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
    title_features: "Özellikler — CanoMind",

    nav_features: "Özellikler",
    nav_download: "İndir",
    nav_faq: "SSS",
    nav_privacy: "Gizlilik Politikası",
    nav_terms: "Hüküm ve Kullanım Koşulları",
    nav_about: "Hakkında",

    hero_title: "Fikirlerinizi diyagrama dönüştürün.",
    hero_sub: "Akış şemaları, zihin haritaları, notlar ve Gantt planları tek bir masaüstü uygulamada. Varsayılan olarak çevrimdışı çalışır.",
    hero_cta: "İndir",
    btn_github: "GitHub'da görüntüle",

    f1_t: "Akış şemaları",
    f1_d: "Visio tarzı şekiller, bağlayıcılar ve hızlı düzenleme.",
    f2_t: "Zihin haritaları",
    f2_d: "XMind benzeri dallanan haritalarla fikirlerinizi düzenleyin.",
    f3_t: "Gantt planlama",
    f3_d: "Görevleri, süreleri ve bağımlılıkları tek ekranda takip edin.",

    shots_title: "Ekran görüntüleri",
    s1_t: "Açılış ekranı",
    s1_d: "Uygulama açıldığında yeni bir diyagram başlatabilir veya mevcut çalışmalarınıza hızla dönebilirsiniz. Başlangıç ekranı sade tutulmuştur, böylece düşünmeye odaklanabilirsiniz.",
    s2_t: "Akış şeması tasarımı",
    s2_d: "Visio tarzı şekilleri sürükleyip bırakarak süreçlerinizi adım adım çizin. Bağlayıcılar, şekiller arasındaki ilişkileri net gösterir ve tek hareketle yeniden konumlandırabilirsiniz. Karmaşık iş akışlarını bile okunabilir bir düzende tutabilirsiniz.",
    s3_t: "Zihin haritaları",
    s3_d: "Ana fikrinizi merkeze yerleştirin ve düşüncelerinizi dallar hâlinde genişletin. Her dal, bağlı alt konularıyla birlikte kolayca düzenlenebilir. Beyin fırtınası ve not alma için idealdir.",
    s4_t: "Gantt planları",
    s4_d: "Projenizdeki görevleri başlangıç ve bitiş tarihleriyle birlikte zaman çizelgesi üzerinde görün. Görevler arasındaki bağımlılıkları tanımlayarak hangi işin hangisine bağlı olduğunu takip edin.",
    s5_t: "Zaman çizelgesi şablonları",
    s5_d: "Hazır şablonlarla planlamaya hızlıca başlayın. Şablonu kendi görevlerinize, tarihlerinize ve renklerinize göre uyarlayabilirsiniz. Tekrar eden projelerde şablonları yeniden kullanmak zaman kazandırır.",
    s6_t: "Açık tema",
    s6_d: "Gün ışığında çalışmayı tercih edenler için açık tema sayfayı ferah gösterir. Metinler ve şekiller yüksek kontrastla okunur, böylece diyagramlarınızın ayrıntılarını kaçırmazsınız.",
    s7_t: "Sepya tema",
    s7_d: "Sıcak tonlu sepya teması, uzun okuma ve yazma oturumlarında göz yorgunluğunu azaltmaya yardımcı olur. Kâğıt hissi veren renk paleti, notlarınızı ve taslaklarınızı sakin bir ortamda hazırlamanızı sağlar.",
    s8_t: "Koyu tema",
    s8_d: "Düşük ışıklı ortamlarda çalışmak için tasarlanmış koyu tema, arayüzün parlaklığını yumuşatır. Diyagram renkleri koyu zeminde net görünür ve gece kullanımında dikkat dağıtmaz.",
    s9_t: "Tema seçenekleri",
    s9_d: "Açık, koyu ve sepya temalar arasında dilediğiniz zaman geçiş yapabilirsiniz. Tema seçimi, çalışma tarzınıza ve ortamınıza göre arayüzü kişiselleştirmenizi sağlar.",
    s10_t: "Farklı kaydet",
    s10_d: "Çalışmanızı istediğiniz konuma ve biçimde kaydedin. Farklı kaydet penceresi, dosya adını ve hedef klasörü seçmenizi sağlar. Hazırladığınız diyagramları ve belgeleri kolayca paylaşabilirsiniz.",

    platforms_title: "Desteklenen işletim sistemleri ve gereksinimler",
    plat_win: "Windows",
    plat_mac: "macOS",
    plat_linux: "Linux",
    req_win: "Windows 10 · En az 4 GB RAM",
    req_mac: "macOS 11 Big Sur veya üzeri (Intel ve Apple Silicon) · En az 4 GB RAM",
    req_linux: "Ubuntu 22.04 veya eşdeğeri · En az 4 GB RAM",
    req_android: "[Minimum Android sürümü] · [Minimum RAM]",
    req_ios: "[Minimum iOS sürümü] · [Minimum RAM]",
    req_ram: "Tüm platformlarda minimum 4 GB RAM",

    download_title: "Hemen indirin",
    download_sub: "Tüm sürümler ve sürüm notları GitHub'da yayınlanır.",
    dl_win: "Windows için indir",
    dl_mac: "macOS için indir",
    dl_linux: "Linux için indir",
    plat_android: "Android",
    plat_ios: "iOS",
    store_label: "Mağazadan indir",

    footer_rights: "© 2026 Canomorph Creative. CanoMind, MIT lisansı ile yayınlanmaktadır.",

    features_h: "Özellikler",
    features_html: `
      <p>CanoMind; diyagram, zihin haritası, not ve planlama araçlarını tek bir masaüstü uygulamada bir araya getirir. Aşağıda uygulamanın temel özelliklerini bulabilirsiniz.</p>

      <h2>Akış şemaları</h2>
      <p>Visio tarzı şekiller ve bağlayıcılarla süreçlerinizi görsel olarak çizin. Şekilleri sürükleyip bırakarak yerleştirin, bağlayıcılarla ilişkileri gösterin ve diyagramı düzenlerken yapısını koruyun.</p>
      <ul>
        <li>Şekillerle hızlı çizim</li>
        <li>Şekiller arasında bağlayıcılar ve ilişki gösterimi</li>
        <li>Karmaşık iş akışlarını okunabilir düzende tutma</li>
      </ul>

      <h2>Zihin haritaları</h2>
      <p>Ana fikrinizi merkeze yerleştirin ve düşüncelerinizi dallar hâlinde genişletin. Her dal, kendi alt konularıyla birlikte yeniden düzenlenebilir. Beyin fırtınası, araştırma notları ve fikirlerin birbiriyle ilişkisini görmek için uygundur.</p>

      <h2>Gantt planları</h2>
      <p>Görevlerinizi başlangıç ve bitiş tarihleriyle birlikte zaman çizelgesi üzerinde görün. Görevler arasında bağımlılık tanımlayarak hangi işin hangisine bağlı olduğunu takip edin.</p>

      <h2>Zaman çizelgesi şablonları</h2>
      <p>Hazır şablonlarla planlamaya hızlıca başlayın. Şablonları kendi görevlerinize, tarihlerinize ve renklerinize göre uyarlayın. Tekrar eden projelerde şablonlar zaman kazandırır.</p>

      <h2>Notlar ve yapılacaklar listeleri</h2>
      <p>Düşüncelerinizi, çalışma notlarınızı ve yapılacaklar listelerinizi aynı uygulamada tutun. Diyagramlarınızın yanında notlar alarak bağlamı kaybetmeden çalışmaya devam edin.</p>

      <h2>Temalar</h2>
      <p>Açık, sepya ve koyu tema arasından çalışma ortamınıza uygun olanı seçin. Koyu tema düşük ışıklı ortamlar için, sepya tema uzun okuma ve yazma oturumları için, açık tema ise gün ışığında çalışmak için tasarlanmıştır.</p>

      <h2>Dosya işlemleri ve paylaşım</h2>
      <p>Çalışmalarınızı istediğiniz konuma ve biçimde kaydedin. Farklı kaydet penceresiyle dosya adını ve hedef klasörü seçin. Hazırladığınız diyagramları ve belgeleri paylaşarak ekibinizle veya başkalarıyla kolayca paylaşın.</p>

      <h2>Çevrimdışı çalışma</h2>
      <p>CanoMind varsayılan olarak çevrimdışı çalışır. Hesap oluşturmanız, oturum açmanız veya bulut senkronizasyonu kurmanız gerekmez. Dosyalarınız yalnızca kendi bilgisayarınızda saklanır.</p>

      <h2>Platformlar ve açık kaynak</h2>
      <p>CanoMind; Windows, macOS ve Linux'ta kullanılabilir. MIT lisansı ile açık kaynak olarak yayınlanır, kaynak kodu GitHub üzerinde herkese açıktır.</p>
    `,

    faq_h: "Sık Sorulan Sorular",
    faq_html: `
      <details>
        <summary>CanoMind ücretsiz mi?</summary>
        <p>Evet. CanoMind, MIT lisansı ile açık kaynak olarak yayınlanmaktadır. Lisans koşulları için <a href="kosullar.html">Hüküm ve Kullanım Koşulları</a> sayfasına bakın.</p>
      </details>
      <details>
        <summary>Hangi işletim sistemlerini destekliyor?</summary>
        <p>Windows 10, macOS 11 Big Sur ve üzeri, Ubuntu 22.04 veya eşdeğeri Linux dağıtımları. Masaüstü sürümler için en az 4 GB RAM gerekir. Android ve iOS sürümleri için gereksinimler [sürümleri yazın] ilgili mağazada belirtilecektir.</p>
      </details>
      <details>
        <summary>İnternet olmadan çalışır mı?</summary>
        <p>Evet. CanoMind varsayılan olarak çevrimdışı çalışır. Zihin haritalarınızı, notlarınızı, yapılacaklar listelerinizi ve diyagramlarınızı internet bağlantısı olmadan oluşturabilir, düzenleyebilir ve paylaşabilirsiniz.</p>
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
        <summary>Açık kaynak olduğu için kaynak koduna ulaşabilir miyim?</summary>
        <p>Evet. Kaynak kodu GitHub üzerinde <a href="https://github.com/canomorph/canomind" target="_blank" rel="noopener">canomorph/canomind</a> deposunda yer alır.</p>
      </details>
      <details>
        <summary>Hata bildirebilir veya öneride bulunabilir miyim?</summary>
        <p>Evet. GitHub üzerindeki <a href="https://github.com/canomorph/canomind/issues" target="_blank" rel="noopener">Issues</a> sayfasından bildirebilirsiniz.</p>
      </details>`,

    privacy_h: "Gizlilik Politikası",
    privacy_html: `
      <p>Son güncelleme: [GG.AA.YYYY]</p>
      <p>Bu Gizlilik Politikası; CanoMind masaüstü uygulamasını ve bu web sitesini kapsar. Geliştirici: Canomorph Creative [Ticari unvan değişirse burada güncellenecektir].</p>

      <h2>1. Genel ilke</h2>
      <p>CanoMind, verilerinizi sizin cihazınızda tutmak üzere tasarlanmıştır. Uygulama varsayılan olarak çevrimdışı çalışır. Hesap oluşturmanız, kayıt olmanız veya kişisel bilgi vermeniz gerekmez.</p>

      <h2>2. Uygulama tarafından toplanan veriler</h2>
      <p>CanoMind uygulaması; ad, soyad, e-posta, telefon, konum, kişi rehberi veya benzeri kişisel verileri toplamaz. Uygulama kullanım istatistikleri, cihaz tanımlayıcıları, çerez veya izleme bilgileri üretmez ve bunları geliştiriciye iletmez.</p>
      <p>Oluşturduğunuz diyagramlar, zihin haritaları, notlar, yapılacaklar listeleri ve diğer dosyalar yalnızca cihazınızda saklanır. Bu içerikler geliştiriciye gönderilmez.</p>

      <h2>3. Ağ bağlantıları</h2>
      <p>Uygulama, normal kullanımda herhangi bir sunucuya bağlanmaz. Yalnızca siz açıkça bir bağlantıyı (örneğin GitHub sayfası veya bir web adresi) açtığınızda, o sitenin kendi gizlilik politikası geçerli olur. Bu bağlantılar dışındaki hiçbir ağ isteği uygulama tarafından otomatik olarak yapılmaz.</p>
      <p>[Uygulamada ağ bağlantısı gerektiren bir özellik (ör. güncelleme denetimi, bağlantılı paylaşım) varsa, bu özelliği, hangi veriyi gönderdiğini ve hangi sunucuya bağlandığını burada açıklayın. Yoksa bu paragrafı olduğu gibi bırakın.]</p>

      <h2>4. Web sitesi</h2>
      <p>Bu tanıtım sitesi statik sayfalardan oluşur. Site, geliştirici tarafından kişisel veri toplamaya yönelik bir form, hesap sistemi veya reklam içermez. Site, GitHub Pages altyapısı üzerinde barındırılmaktadır. GitHub, sunucu günlüklerinde IP adresi gibi teknik verileri kendi gizlilik politikası çerçevesinde işleyebilir. Bu konuda ayrıntılı bilgi için GitHub'ın gizlilik politikasına bakabilirsiniz.</p>
      <p>Sitede dil seçeneklerinden Español, Deutsch, Français veya 中文 seçtiğinizde sayfa metinleri, Google tarafından sağlanan Google Çeviri hizmeti ile otomatik olarak çevrilir. Bu durumda sayfadaki metinler Google'a iletilir ve tercihinizi hatırlamak için tarayıcınızda "googtrans" adlı işlevsel bir çerez oluşturulur. Bu veri işleme Google'ın gizlilik politikasına tabidir. Bu sitede analitik, reklam veya izleme amaçlı çerez kullanılmamaktadır. Türkçe ve English seçeneklerinde Google ile herhangi bir bağlantı kurulmaz.</p>

      <h2>5. Veri paylaşımı ve üçüncü taraflar</h2>
      <p>Geliştirici, kullanıcılara ait herhangi bir veriyi satmaz, kiralamaz veya pazarlama amacıyla üçüncü kişilerle paylaşmaz. Yasal bir yükümlülük, mahkeme kararı veya resmi makam talebi olması durumunda yalnızca bu talebin gerektirdiği ölçüde bilgi paylaşılabilir.</p>

      <h2>6. Veri güvenliği</h2>
      <p>Verilerin güvenliği büyük ölçüde cihazınızdaki güvenlik önlemlerine bağlıdır. Dosyalarınızı düzenli olarak yedeklemeniz ve cihazınızı yetkisiz erişime karşı korumanız önerilir. Geliştirici, uygulamanın açık kaynak kodunu GitHub üzerinde herkesin incelemesine açık tutar.</p>

      <h2>7. Saklama ve silme</h2>
      <p>Uygulama tarafından geliştiriciye aktarılan bir veri olmadığı için geliştiricinin saklayacağı bir kullanıcı verisi yoktur. Oluşturduğunuz dosyaları, uygulamayı kaldırarak veya dosyaları silerek kendiniz kaldırabilirsiniz.</p>

      <h2>8. Çocukların gizliliği</h2>
      <p>CanoMind, bilerek 13 yaş altındaki çocuklardan kişisel veri toplamaz. Uygulamanın kullanımı, ülkenizdeki yasal yaş sınırlarına ve veli denetimine tabi olabilir.</p>

      <h2>9. Türkiye: Kişisel Verilerin Korunması Kanunu (KVKK, 6698 sayılı)</h2>
      <p>Veri sorumlusu: Canomorph Creative [Ticari unvan ve adres bilgisi]. Yukarıda açıklandığı üzere, geliştirici kullanıcılara ait kişisel verileri toplamamakta, işlememekte ve aktarmamaktadır. Buna rağmen KVKK'nın 11. maddesi kapsamındaki haklarınız saklıdır: kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, KVKK'da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemler ile analiz edilmesi sonucu aleyhinize bir sonuç doğmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme. Başvurularınızı yukarıdaki iletişim adresine yazılı olarak iletebilirsiniz.</p>

      <h2>10. Avrupa Birliği: Genel Veri Koruma Tüzüğü (GDPR)</h2>
      <p>Avrupa Ekonomik Alanı'nda yaşıyorsanız, geliştirici kişisel veri işlemediği için GDPR kapsamında bir veri sorumlusu faaliyeti yürütmemektedir. Uygulamanın kullanımı sırasında hiçbir kişisel veri toplanmadığından, GDPR kapsamındaki erişim, düzeltme, silme, işlemeyi kısıtlama ve veri taşınabilirliği haklarının uygulanacağı bir veri işleme bulunmamaktadır. Yine de sorularınız için iletişim bölümündeki adresi kullanabilirsiniz. [Geliştirici AB'de bir temsilci atarsa veya bir veri koruma sorumlusu belirlerse, bilgilerini burada belirtin.]</p>

      <h2>11. Amerika Birleşik Devletleri</h2>
      <p>Geliştirici, Amerika Birleşik Devletleri'ndeki eyalet gizlilik yasalarının (ör. California Consumer Privacy Act) eşik koşullarını karşılayacak düzeyde kişisel veri toplamamaktadır. Bu nedenle, söz konusu yasalar kapsamında ayrıca bildirimde bulunulması gerekmemektedir. [Gelecekte ABD'de kişisel veri toplanmaya başlanırsa bu bölüm güncellenecektir.]</p>

      <h2>12. Politika değişiklikleri</h2>
      <p>Bu politika gerektiğinde güncellenebilir. Yapılan önemli değişiklikler bu sayfada yayımlanır ve sayfanın üstündeki "son güncelleme" tarihi değiştirilir.</p>

      <h2>13. İletişim</h2>
      <p>Gizlilik ile ilgili sorularınız ve haklarınızı kullanma talepleriniz için: canomorph@outlook.com</p>`,

    terms_h: "Hüküm ve Kullanım Koşulları",
    terms_html: `
      <p>Son güncelleme: [GG.AA.YYYY]</p>
      <p>Bu koşullar; <strong>CanoMind</strong> masaüstü uygulamasının ve bu web sitesinin kullanımını düzenler. Geliştirici: Canomorph Creative [Ticari unvan değişirse burada güncellenecektir].</p>

      <h2>1. Kabul</h2>
      <p>CanoMind'ı indirerek, kurarak, çalıştırarak veya bu web sitesini kullanarak işbu koşulları kabul etmiş sayılırsınız. Kabul etmiyorsanız uygulamayı kullanmayın ve siteyi ziyaret etmeyin. Koşulları kabul etmeniz, kullandığınız dönemde geçerli olan sürümü kabul ettiğiniz anlamına gelir.</p>

      <h2>2. Hizmetin tanımı</h2>
      <p>CanoMind, akış şemaları, zihin haritaları, notlar, yapılacaklar listeleri, Gantt planları ve benzeri diyagram/belge özelliklerini sağlayan bir masaüstü uygulamadır. Uygulama varsayılan olarak çevrimdışı çalışır; hesap, oturum açma veya bulut senkronizasyonu gerektirmez. Hizmet, Windows, macOS ve Linux işletim sistemlerinde kullanılabilir. Minimum sistem gereksinimleri web sitesinde belirtilmiştir.</p>

      <h2>3. Lisans</h2>
      <p>CanoMind, <strong>MIT Lisansı</strong> kapsamında açık kaynak olarak yayınlanmaktadır. MIT Lisansı; kaynak kodunu kullanma, kopyalama, değiştirme, birleştirme, yayımlama, dağıtma, alt lisanslama ve satma haklarını, ilgili telif hakkı bildiriminin ve lisans metninin yazılım kopyalarında korunması koşuluyla tanır. Lisansın tam metni, kaynak kodu deposunda yer alan LICENSE dosyasındadır. Yazılım "olduğu gibi" sunulur; MIT Lisansı'nda belirtildiği üzere hiçbir açık veya zımni garanti verilmez. Lisans metninde bir çelişki olması durumunda, MIT Lisansı'nın metni esas alınır.</p>
      <p>MIT Lisansı, uygulamanın kullanımına ilişkin bu koşulların kapsamını daraltmaz; bu koşullar ile lisans metni birlikte okunur.</p>

      <h2>4. Fikri mülkiyet</h2>
      <p>CanoMind yazılımının kaynak kodu, tasarımı, arayüzü, metinleri ve "CanoMind" adı ile logosu (varsa) Canomorph Creative'e aittir. Üçüncü taraf kütüphaneler, kendi lisansları kapsamında kullanılır; bu kütüphanelerin lisans bildirimleri kaynak kodu deposunda ayrıca belirtilmiştir. Uygulama içinde oluşturduğunuz diyagramlar, zihin haritaları, notlar ve diğer içerikler size aittir. Geliştirici bu içerikler üzerinde herhangi bir hak talep etmez.</p>

      <h2>5. Kullanım kuralları</h2>
      <ul>
        <li>Uygulamayı ve web sitesini yürürlükteki yasalara uygun şekilde kullanacaksınız.</li>
        <li>Başkalarının fikri mülkiyet haklarını, gizliliğini veya diğer yasal haklarını ihlal edecek içerik oluşturmayacaksınız.</li>
        <li>Uygulamanın güvenliğini bozmaya, kötü amaçlı yazılım dağıtmaya veya yetkisiz erişim denemelerinde bulunmaya çalışmayacaksınız.</li>
        <li>Web sitesinin işleyişini engelleyen, aşırı yük bindiren veya veri toplamaya yönelik otomatik araçlar (robot, tarayıcı, kazıyıcı) kullanmayacaksınız. Arama motorlarının sitenin içeriğini dizinlemesi bu maddenin dışındadır.</li>
      </ul>
      <p>Açık kaynak lisansı, kaynak koduyla birlikte yasal ve üçüncü taraf haklarına saygı gösterilmesini gerektirir. Lisans kapsamındaki kullanım ve dağıtım, bu bölümdeki kurallara tabidir.</p>

      <h2>6. Web sitesi içeriği</h2>
      <p>Web sitesindeki bilgiler yalnızca genel bilgilendirme amacı taşır. Hukuki, teknik, finansal veya tıbbi tavsiye niteliği taşımaz. İçerik eksik, hatalı veya güncel olmayabilir. Bu bilgilere dayanarak aldığınız kararların sorumluluğu size aittir.</p>

      <h2>7. Bağlantılar ve üçüncü taraf hizmetler</h2>
      <p>Web sitesi; GitHub ve diğer üçüncü taraf sitelere bağlantılar içerebilir. Bu sitelerin içeriğinden, gizlilik uygulamalarından veya doğruluğundan geliştirici sorumlu değildir. Bağlantılar yalnızca kolaylık amacıyla verilmiştir ve bir onay anlamına gelmez.</p>

      <h2>8. Garanti reddi</h2>
      <p>Yasaların izin verdiği azami ölçüde; uygulama ve web sitesi "olduğu gibi" ve "mevcut hâliyle" sunulur. Ticari elverişlilik, belirli bir amaca uygunluk, kesintisiz veya hatasız çalışma ya da veri kaybı olmayacağına dair açık veya zımni hiçbir garanti verilmez.</p>

      <h2>9. Sorumluluğun sınırlandırılması</h2>
      <p>Yasaların izin verdiği azami ölçüde; Canomorph Creative ve çalışanları, uygulamanın veya web sitesinin kullanımından ya da kullanılamamasından doğan dolaylı, tesadüfi, özel veya sonuç olarak ortaya çıkan zararlardan (veri kaybı, kâr kaybı, iş kesintisi, üçüncü kişi talepleri dâhil) sorumlu tutulamaz. Yasaların zorunlu kıldığı hâllerde, özellikle kasten veya ağır kusurdan doğan zararlar ile kişisel yaralanma veya ölüm hâllerinde bu sınırlama uygulanmaz. Verilerinizi düzenli olarak yedeklemeniz önerilir.</p>

      <h2>10. Ticari markalar</h2>
      <p>"CanoMind" adı ve ilgili görseller, Canomorph Creative'in ticari markası veya ticari adı olarak kullanılabilir. Bu marka ve adların izinsiz kullanımı yasaktır. MIT Lisansı, marka haklarına ilişkin bir lisans vermez. [Marka tescil durumu varsa buraya yazın.]</p>

      <h2>11. Fesih</h2>
      <p>Bu koşulları ihlal etmeniz hâlinde, kullanım hakkınız sona erer. Uygulamayı kaldırarak ve web sitesini kullanmayı bırakarak istediğiniz zaman kullanımı sonlandırabilirsiniz. MIT Lisansı kapsamında daha önce alınmış kopyalar, lisansın kendi koşulları çerçevesinde geçerliliğini sürdürür.</p>

      <h2>12. Değişiklikler</h2>
      <p>Geliştirici bu koşulları ve uygulamayı zaman zaman değiştirebilir. Değişiklikler bu sayfada yayımlanır ve yayım tarihinden itibaren geçerli olur. Değişikliklerden sonra uygulamayı kullanmaya devam etmeniz, güncel koşulları kabul ettiğiniz anlamına gelir.</p>

      <h2>13. Uygulanacak hukuk ve yetki</h2>
      <p>Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Bu koşullardan doğan veya bunlarla bağlantılı uyuşmazlıklarda Türkiye Cumhuriyeti mahkemeleri ve icra daireleri yetkilidir. Tüketici olarak sahip olduğunuz, Türkiye'de veya bulunduğunuz ülkede zorunlu olarak uygulanacak hakların saklı olduğunu kabul edersiniz. [Mahkeme veya tüketici hakem heyeti bilgisi gerekiyorsa buraya yazın.]</p>

      <h2>14. Genel hükümler</h2>
      <p>Bu koşullardan herhangi birinin geçersiz olması, diğer hükümlerin geçerliliğini etkilemez. Geliştirici tarafından bir hakkın kullanılmaması, bu hakkından vazgeçildiği anlamına gelmez.</p>

      <h2>15. İletişim</h2>
      <p>Koşullarla ilgili sorularınız için: canomorph@outlook.com</p>`,

    about_h: "Hakkında",
    about_html: `
      <p>CanoMind; akış şemaları, zihin haritaları, notlar, yapılacaklar listeleri ve Gantt planlarını tek bir masaüstü uygulamada bir araya getirmek için geliştirilmiştir. Varsayılan olarak çevrimdışı çalışır; kendi özgün içeriklerinizi oluşturmanıza ve hazırladığınız dosyaları paylaşmanıza olanak tanır.</p>
      <p>Uygulama MIT lisansı ile açık kaynak olarak yayınlanmaktadır. Windows, macOS ve Linux'ta kullanılabilir. TypeScript ile yazılmıştır.</p>
      <h2>Geliştirici</h2>
      <p>Canomorph Creative</p>
      <h2>İletişim</h2>
      <p>E-posta: canomorph@outlook.com<br>GitHub: <a href="https://github.com/canomorph" target="_blank" rel="noopener">github.com/canomorph</a></p>`
  },

  en: {
    title_index: "CanoMind — Diagram & Mind Map App",
    title_faq: "FAQ — CanoMind",
    title_privacy: "Privacy Policy — CanoMind",
    title_terms: "Terms of Use — CanoMind",
    title_about: "About — CanoMind",
    title_features: "Features — CanoMind",

    nav_features: "Features",
    nav_download: "Download",
    nav_faq: "FAQ",
    nav_privacy: "Privacy Policy",
    nav_terms: "Terms of Use",
    nav_about: "About",

    hero_title: "Turn your ideas into diagrams.",
    hero_sub: "Flowcharts, mind maps, notes and Gantt plans in one desktop app. Works offline by default.",
    hero_cta: "Download",
    btn_github: "View on GitHub",

    f1_t: "Flowcharts",
    f1_d: "Visio-style shapes, connectors and fast editing.",
    f2_t: "Mind maps",
    f2_d: "Organize your ideas with XMind-like branching maps.",
    f3_t: "Gantt planning",
    f3_d: "Track tasks, durations and dependencies on one screen.",

    shots_title: "Screenshots",
    s1_t: "Opening screen",
    s1_d: "When the app opens, you can start a new diagram or quickly return to your current work. The start screen is kept simple so you can focus on thinking.",
    s2_t: "Flowchart design",
    s2_d: "Draw your processes step by step by dragging and dropping Visio-style shapes. Connectors show the relationships between shapes clearly, and you can reposition them with a single move. Even complex workflows stay readable.",
    s3_t: "Mind maps",
    s3_d: "Place your main idea at the center and expand your thoughts into branches. Each branch, with its sub-topics, can be easily reorganized. Ideal for brainstorming and note-taking.",
    s4_t: "Gantt charts",
    s4_d: "See your project tasks on a timeline with their start and end dates. Define dependencies between tasks to track which work depends on which. Control your plans on one screen.",
    s5_t: "Timeline templates",
    s5_d: "Start planning quickly with ready-made templates. Adapt the template to your own tasks, dates and colors. Reusing templates for recurring projects saves time.",
    s6_t: "Light theme",
    s6_d: "For those who prefer working in daylight, the light theme keeps the page bright and airy. Text and shapes are read with high contrast, so you do not miss the details of your diagrams.",
    s7_t: "Sepia theme",
    s7_d: "The warm sepia theme helps reduce eye strain during long reading and writing sessions. Its paper-like color palette lets you prepare notes and drafts in a calm environment.",
    s8_t: "Dark theme",
    s8_d: "Designed for working in low-light environments, the dark theme softens the brightness of the interface. Diagram colors remain clear on a dark background and do not distract at night.",
    s9_t: "Theme options",
    s9_d: "Switch between light, dark and sepia themes whenever you like. Choosing a theme lets you personalize the interface to your working style and environment.",
    s10_t: "Save as",
    s10_d: "Save your work to the location and format you want. The Save As window lets you choose the file name and target folder. You can easily share the diagrams and documents you prepare.",

    platforms_title: "Supported operating systems and requirements",
    plat_win: "Windows",
    plat_mac: "macOS",
    plat_linux: "Linux",
    req_win: "Windows 10 · At least 4 GB RAM",
    req_mac: "macOS 11 Big Sur or later (Intel and Apple Silicon) · At least 4 GB RAM",
    req_linux: "Ubuntu 22.04 or equivalent · At least 4 GB RAM",
    req_android: "[Minimum Android version] · [Minimum RAM]",
    req_ios: "[Minimum iOS version] · [Minimum RAM]",
    req_ram: "Minimum 4 GB RAM on all platforms",

    download_title: "Download now",
    download_sub: "All versions and release notes are published on GitHub.",
    dl_win: "Download for Windows",
    dl_mac: "Download for macOS",
    dl_linux: "Download for Linux",
    plat_android: "Android",
    plat_ios: "iOS",
    store_label: "Download on",

    footer_rights: "© 2026 Canomorph Creative. CanoMind is released under the MIT License.",

    features_h: "Features",
    features_html: `
      <p>CanoMind brings diagram, mind map, note and planning tools together in one desktop app. The main features are listed below.</p>

      <h2>Flowcharts</h2>
      <p>Draw your processes visually with Visio-style shapes and connectors. Drag and drop shapes into place, show relationships with connectors, and keep the structure of your diagram while editing.</p>
      <ul>
        <li>Fast drawing with shapes</li>
        <li>Connectors and relationship display between shapes</li>
        <li>Keeping complex workflows readable</li>
      </ul>

      <h2>Mind maps</h2>
      <p>Place your main idea at the center and expand your thoughts into branches. Each branch can be reorganized together with its sub-topics. Suitable for brainstorming, research notes and seeing how ideas relate to each other.</p>

      <h2>Gantt charts</h2>
      <p>See your tasks on a timeline with their start and end dates. Define dependencies between tasks to track which work depends on which.</p>

      <h2>Timeline templates</h2>
      <p>Start planning quickly with ready-made templates. Adapt the templates to your own tasks, dates and colors. Templates save time on recurring projects.</p>

      <h2>Notes and to-do lists</h2>
      <p>Keep your thoughts, work notes and to-do lists in the same app. Take notes alongside your diagrams and continue working without losing context.</p>

      <h2>Themes</h2>
      <p>Choose the light, sepia or dark theme that suits your working environment. The dark theme is designed for low-light conditions, the sepia theme for long reading and writing sessions, and the light theme for working in daylight.</p>

      <h2>File operations and sharing</h2>
      <p>Save your work to the location and format you want. Use the Save As window to choose the file name and target folder. Share the diagrams and documents you prepare with your team or with others.</p>

      <h2>Offline use</h2>
      <p>CanoMind works offline by default. You do not need to create an account, sign in or set up cloud sync. Your files are stored only on your own computer.</p>

      <h2>Platforms and open source</h2>
      <p>CanoMind is available on Windows, macOS and Linux. It is released as open source under the MIT License, and its source code is publicly available on GitHub.</p>
    `,

    faq_h: "Frequently Asked Questions",
    faq_html: `
      <details>
        <summary>Is CanoMind free?</summary>
        <p>Yes. CanoMind is released as open source under the MIT License. See the <a href="kosullar.html">Terms of Use</a> for details.</p>
      </details>
      <details>
        <summary>Which operating systems are supported?</summary>
        <p>Windows 10, macOS 11 Big Sur and later, and Ubuntu 22.04 or equivalent Linux distributions. Desktop versions require at least 4 GB RAM. Android and iOS requirements [enter versions] will be listed in the respective store.</p>
      </details>
      <details>
        <summary>Does it work without an internet connection?</summary>
        <p>Yes. CanoMind works offline by default. You can create, edit and share your mind maps, notes, to-do lists and diagrams without an internet connection.</p>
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
        <summary>Can I access the source code?</summary>
        <p>Yes. The source code is available on GitHub at <a href="https://github.com/canomorph/canomind" target="_blank" rel="noopener">canomorph/canomind</a>.</p>
      </details>
      <details>
        <summary>Can I report a bug or suggest a feature?</summary>
        <p>Yes. Use the <a href="https://github.com/canomorph/canomind/issues" target="_blank" rel="noopener">Issues</a> page on GitHub.</p>
      </details>`,

    privacy_h: "Privacy Policy",
    privacy_html: `
      <p>Last updated: [DD.MM.YYYY]</p>
      <p>This Privacy Policy covers the CanoMind desktop application and this website. Developer: Canomorph Creative [will be updated if the legal name changes].</p>

      <h2>1. General principle</h2>
      <p>CanoMind is designed to keep your data on your device. The app works offline by default. You do not need to create an account, register or provide personal information.</p>

      <h2>2. Data collected by the app</h2>
      <p>The CanoMind application does not collect names, email addresses, phone numbers, location, contacts or similar personal data. It does not generate usage statistics, device identifiers, cookies or tracking information, and it does not send such information to the developer.</p>
      <p>The diagrams, mind maps, notes, to-do lists and other files you create are stored only on your device. This content is not sent to the developer.</p>

      <h2>3. Network connections</h2>
      <p>In normal use, the app does not connect to any server. Only when you explicitly open a link (for example, the GitHub page or a web address) does that website's own privacy policy apply. The app makes no other network requests automatically.</p>
      <p>[If the app includes a feature that requires a network connection (for example, an update check or a shareable link), describe the feature here, the data it sends and the server it connects to. If there is no such feature, leave this paragraph as it is.]</p>

      <h2>4. Website</h2>
      <p>This promotional website consists of static pages. It does not contain forms that collect personal data, accounts or advertising. The site is hosted on GitHub Pages. GitHub may process technical data such as IP addresses in its server logs under its own privacy policy, which you can review on GitHub's website.</p>
      <p>When you select Español, Deutsch, Français or 中文 on this site, page text is automatically translated by Google Translate. In that case, the text on the page is sent to Google, and a functional cookie named "googtrans" is set in your browser to remember your choice. This processing is subject to Google's privacy policy. This website does not use analytics, advertising or tracking cookies. Selecting Türkçe or English does not establish any connection with Google.</p>

      <h2>5. Sharing and third parties</h2>
      <p>The developer does not sell, rent or share any user data with third parties for marketing purposes. Information may be disclosed only to the extent required by a legal obligation, a court order or an official authority request.</p>

      <h2>6. Data security</h2>
      <p>Security of your data depends largely on the security measures of your device. We recommend that you back up your files regularly and protect your device against unauthorized access. The source code is publicly available on GitHub for anyone to review.</p>

      <h2>7. Retention and deletion</h2>
      <p>Because the app does not transfer user data to the developer, the developer holds no user data to retain. You can delete the files you create yourself, or remove the application.</p>

      <h2>8. Children's privacy</h2>
      <p>CanoMind does not knowingly collect personal data from children under 13. Use of the app may be subject to age limits and parental supervision under the laws of your country.</p>

      <h2>9. Türkiye: Law No. 6698 on the Protection of Personal Data (KVKK)</h2>
      <p>Data controller: Canomorph Creative [Legal name and address]. As described above, the developer does not collect, process or transfer personal data of users. Nevertheless, your rights under Article 11 of KVKK remain in effect: to learn whether your personal data is processed, to request information if it is, to learn the purpose of processing and whether it is used accordingly, to know the third parties to whom it is transferred domestically or abroad, to request correction if it is incomplete or inaccurate, to request deletion or destruction under the conditions set out in KVKK, to request that third parties to whom the data was transferred be notified of such corrections or deletions, to object to a result arising against you from analysis of data exclusively by automated systems, and to claim compensation for damages suffered due to unlawful processing. You may submit your requests in writing to the contact address below.</p>

      <h2>10. European Union: General Data Protection Regulation (GDPR)</h2>
      <p>If you are located in the European Economic Area, the developer does not carry out data controller activities under the GDPR, since no personal data is processed through the app or website. Because no personal data is collected, there are no processing activities to which the access, rectification, erasure, restriction and portability rights would apply. You may still use the contact address below for questions. [If the developer appoints an EU representative or a data protection officer, add their details here.]</p>

      <h2>11. United States</h2>
      <p>The developer does not collect personal information in amounts that meet the thresholds of US state privacy laws (for example, the California Consumer Privacy Act), so no additional disclosures under those laws currently apply. [If personal information collection begins in the future, this section will be updated.]</p>

      <h2>12. Changes to this policy</h2>
      <p>This policy may be updated when necessary. Material changes will be published on this page and the "last updated" date will be revised.</p>

      <h2>13. Contact</h2>
      <p>For privacy questions and requests to exercise your rights: canomorph@outlook.com</p>`,

    terms_h: "Terms of Use",
    terms_html: `
      <p>Last updated: [DD.MM.YYYY]</p>
      <p>These terms govern the use of the <strong>CanoMind</strong> desktop application and this website. Developer: Canomorph Creative [will be updated if the legal name changes].</p>

      <h2>1. Acceptance</h2>
      <p>By downloading, installing, running or using CanoMind, or by using this website, you agree to these terms. If you do not agree, do not use the app and do not visit the website. Accepting these terms means accepting the version in effect when you use the app or website.</p>

      <h2>2. Description of the service</h2>
      <p>CanoMind is a desktop application that provides flowcharts, mind maps, notes, to-do lists, Gantt plans and similar diagram and document features. The app works offline by default and requires no account, sign-in or cloud sync. The service is available on Windows, macOS and Linux. Minimum system requirements are listed on the website.</p>

      <h2>3. License</h2>
      <p>CanoMind is released as open source under the <strong>MIT License</strong>. The MIT License grants the rights to use, copy, modify, merge, publish, distribute, sublicense and sell copies of the software, provided that the copyright notice and the license text are included in all copies or substantial portions of the software. The full text of the license is in the LICENSE file in the source code repository. The software is provided "as is", and, as stated in the MIT License, no express or implied warranty is given. If there is any inconsistency between these terms and the MIT License regarding the software's license, the text of the MIT License prevails.</p>

      <h2>4. Intellectual property</h2>
      <p>The CanoMind source code, design, interface, texts and name and logo (if any) belong to Canomorph Creative. Third-party libraries are used under their own licenses, and their license notices are listed in the source code repository. The diagrams, mind maps, notes and other content you create with the app belong to you, and the developer does not claim any rights to that content.</p>

      <h2>5. Rules of use</h2>
      <ul>
        <li>You will use the app and the website in compliance with applicable law.</li>
        <li>You will not create content that infringes the intellectual property, privacy or other legal rights of others.</li>
        <li>You will not attempt to compromise the security of the app, distribute malicious software or attempt unauthorized access.</li>
        <li>You will not use bots, crawlers or scrapers to overload the website or extract data from it. Indexing of the site by search engines is excluded from this restriction.</li>
      </ul>
      <p>An open source license requires that legal and third-party rights are respected together with the source code. Use and distribution under the license are also subject to this section.</p>

      <h2>6. Website content</h2>
      <p>The information on the website is for general information only. It is not legal, technical, financial or medical advice. Content may be incomplete, inaccurate or out of date. You are responsible for any decisions you make based on it.</p>

      <h2>7. Links and third-party services</h2>
      <p>The website may contain links to GitHub and other third-party sites. The developer is not responsible for the content, privacy practices or accuracy of those sites. Links are provided for convenience and do not imply endorsement.</p>

      <h2>8. Disclaimer of warranties</h2>
      <p>To the fullest extent permitted by law, the app and the website are provided "as is" and "as available". No express or implied warranties are given, including merchantability, fitness for a particular purpose, uninterrupted or error-free operation, or the absence of data loss.</p>

      <h2>9. Limitation of liability</h2>
      <p>To the fullest extent permitted by law, Canomorph Creative and its personnel are not liable for indirect, incidental, special or consequential damages arising from the use of, or inability to use, the app or the website, including data loss, loss of profit, business interruption and third-party claims. Where mandatory law requires, in particular for damages caused by intent or gross negligence and for personal injury or death, this limitation does not apply. We recommend that you back up your data regularly.</p>

      <h2>10. Trademarks</h2>
      <p>The name "CanoMind" and related visual elements may be used by Canomorph Creative as trademarks or trade names. Unauthorized use of these marks and names is prohibited. The MIT License does not grant any trademark rights. [Add trademark registration status if applicable.]</p>

      <h2>11. Termination</h2>
      <p>If you violate these terms, your right to use the service ends. You may stop using the app at any time by uninstalling it, and you may stop using the website at any time. Copies obtained under the MIT License before termination remain governed by the terms of that license.</p>

      <h2>12. Changes</h2>
      <p>The developer may change these terms and the app from time to time. Changes are published on this page and take effect from the date of publication. Continued use of the app after changes means you accept the updated terms.</p>

      <h2>13. Governing law and jurisdiction</h2>
      <p>These terms are governed by the laws of the Republic of Türkiye. Courts and enforcement offices of the Republic of Türkiye have jurisdiction over disputes arising from or in connection with these terms. Mandatory consumer rights that apply in your country of residence are not affected. [Add the competent court or consumer arbitration committee if required.]</p>

      <h2>14. General provisions</h2>
      <p>If any provision of these terms is found invalid, the remaining provisions remain in effect. The developer's failure to enforce a right does not waive that right.</p>

      <h2>15. Contact</h2>
      <p>For questions about these terms: canomorph@outlook.com</p>`,

    about_h: "About",
    about_html: `
      <p>CanoMind was built to bring flowcharts, mind maps, notes, to-do lists and Gantt plans together in one desktop app. It works offline by default and lets you create your own original mind maps, notes and to-do lists, and share the files you prepare.</p>
      <p>The app is released as open source under the MIT License. It is available on Windows, macOS and Linux. It is written in TypeScript.</p>
      <h2>Developer</h2>
      <p>Canomorph Creative</p>
      <h2>Contact</h2>
      <p>Email: canomorph@outlook.com<br>GitHub: <a href="https://github.com/canomorph" target="_blank" rel="noopener">github.com/canomorph</a></p>`
  }
};

(function () {
  // Dil listesi. tr ve en: site içi metinler (elle yazıldı).
  // es, de, fr, zh: sayfa, Google Çeviri ile otomatik çevrilir (Türkçe kaynaktan).
  const OWN = ["tr", "en"];
  const AUTO = { es: "es", de: "de", fr: "fr", zh: "zh-CN" };
  const SOURCE = "tr";

  let lang = localStorage.getItem("cm-lang");
  if (!OWN.includes(lang) && !(lang in AUTO)) {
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
  }

  function setGoogCookie(value) {
    const expires = value ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "googtrans=" + value + expires + "; path=/";
  }

  // Çeviri açıksa: Google Çeviri'yi yükle, kaynak dil Türkçe.
  if (lang in AUTO) {
    apply(SOURCE);
    setGoogCookie("/" + SOURCE + "/" + AUTO[lang]);
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({
        pageLanguage: SOURCE,
        includedLanguages: "tr,en,es,de,fr,zh-CN",
        autoDisplay: false
      }, "google_translate_element");
    };
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(s);
  } else {
    apply(lang);
    setGoogCookie("");
  }

  // Seçici: değişince tercihi kaydet ve sayfayı yenile (çeviri durumu temiz başlasın).
  const sel = document.getElementById("lang-select");
  if (sel) {
    sel.value = lang;
    sel.addEventListener("change", () => {
      localStorage.setItem("cm-lang", sel.value);
      location.reload();
    });
  }
})();

/* Mağaza bağlantıları: data-url boşsa gizli kalır; dolduğunda görünür.
   Kartın içinde görünür bağlantı yoksa kart da gizlenir. */
(function () {
  document.querySelectorAll("a.store[data-url]").forEach(a => {
    const u = (a.dataset.url || "").trim();
    if (u) {
      a.href = u;
      a.target = "_blank";
      a.rel = "noopener";
      a.hidden = false;
    } else {
      a.hidden = true;
    }
  });
  document.querySelectorAll(".dl-card").forEach(card => {
    const visible = [...card.querySelectorAll("a")].some(a => !a.hidden);
    card.hidden = !visible;
  });
})();

/* Gereksinim kartları, aynı platformun indirme kartı görünürse görünür. */
(function () {
  document.querySelectorAll(".req-card[data-plat]").forEach(req => {
    const dl = document.querySelector('.dl-card[data-plat="' + req.dataset.plat + '"]');
    req.hidden = !dl || dl.hidden;
  });
})();
