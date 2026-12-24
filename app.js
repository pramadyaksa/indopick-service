/* ==========================================================================
   IndoPick Service — Site Configuration & Interactive Logic
   Edit SITE_CONFIG below with your real details before deploying!
   ========================================================================== */

const SITE_CONFIG = {
  brandName: 'IndoPick Service',
  helperName: 'Raka',
  baseLocation: 'Based in Jakarta, Indonesia (WIB / UTC+7)',
  baseLocationId: 'Berbasis di Jakarta, Indonesia (WIB / UTC+7)',
  // International format without "+" or spaces (e.g. '6281234567890')
  whatsappNumber: '62881080049629',
  email: 'hello@indopickservice.example',
  // Reference exchange rate used in the USD Cost Estimator
  usdToIdrRate: 18532,
  // Minimum flat service fee for shopping proxy (orders up to $250)
  minShoppingFeeUsd: 25,
  // Percentage fee for shopping orders above $250
  shoppingPercentAbove250: 0.10,
};

/* ==========================================================================
   Bilingual Dictionary (Default: EN for US clients, ID for owner preview)
   ========================================================================== */
const I18N = {
  en: {
    'topbar.status': 'Accepting US client requests for Jakarta, Bali, Bandung & nationwide',
    'brand.sub': 'Indonesia → USA',
    'nav.services': 'Services',
    'nav.estimator': 'Cost Estimator',
    'nav.coverage': 'Coverage',
    'nav.how': 'How It Works',
    'nav.faq': 'FAQ',
    'nav.cta': 'Start a Request',
    'hero.eyebrow': 'Personal Shopper & Local Fixer · Paid in USD',
    'hero.title': 'Your trusted person <em>on the ground</em> in Indonesia.',
    'hero.lead': "Want to buy from Indonesian stores that don't accept US cards? Need someone to walk through a Bali villa, check a local supplier, or run an errand in Jakarta? Send the task, get live photo & video proof, and pay easily in US dollars.",
    'hero.ctaPrimary': 'Book a Local Request',
    'hero.ctaSecondary': 'Estimate Cost in USD',
    'hero.trust1': 'Live video & receipt proof',
    'hero.trust2': 'Wise, PayPal & US cards',
    'hero.trust3': 'Replies within 2 hours',
    'hero.cardLive': 'On location · Jakarta & Bali',
    'hero.floatTitle': 'Transparent flat fees',
    'hero.floatSub': 'From $25 / order · Zero hidden markups',
    'strip.1': 'Tokopedia & Shopee proxy buying',
    'strip.2': 'Bali villa & property walk-throughs',
    'strip.3': 'Hand-drawn batik & artisan sourcing',
    'strip.4': 'Specialty Indonesian coffee & spices',
    'strip.5': 'Factory & supplier verification',
    'strip.6': 'Local errands & gift deliveries',
    'services.kicker': 'What I Can Do For You',
    'services.title': 'Simple services, clear USD rates.',
    'services.desc': 'Every task includes real-time WhatsApp updates, original store receipts in Rupiah, and photo or video proof before anything ships or closes.',
    'services.popularTag': 'Most Popular for US Clients',
    'services.bannerTitle': 'Shop Indonesian marketplaces like a local.',
    'services.bannerBody': 'Tokopedia, Shopee, Blibli, Instagram boutiques, and local artisans rarely accept US credit cards or ship directly to America. Send me the link — I verify the seller, pay in Rupiah, inspect the item on video, repack it safely, and ship via DHL Express or FedEx to your doorstep.',
    'services.bannerCta': 'Send a Shopping Link',
    'services.bannerCalc': 'Calculate shipping & fee →',
    'price.flatOrder': '/ order',
    'price.perHour': '/ hour',
    'price.perVisit': '/ visit',
    'price.perTask': '/ task',
    'price.perBox': '/ box',
    'price.perDay': '/ day',
    'srv.book': 'Request this service →',
    'srv1.title': 'Personal Shopping & Proxy',
    'srv1.desc': 'Purchase anything from Tokopedia, Shopee, malls, or local boutiques using Indonesian payment methods, then inspect and forward to the US.',
    'srv1.b1': 'Original Rupiah receipt photo',
    'srv1.b2': 'Seller verification & haggling when possible',
    'srv1.b3': 'Orders over $250 billed at 10% flat',
    'srv2.title': 'Live Video Shopping Tour',
    'srv2.desc': 'Join me on WhatsApp Video or Zoom as I walk through Grand Indonesia, Pasar Baru, Tanah Abang, or Ubud markets and pick items in real time.',
    'srv2.b1': 'Real-time translation & negotiation',
    'srv2.b2': 'Close-up fabric, sizing & quality checks',
    'srv2.b3': 'Buy on the spot and ship together',
    'srv3.title': 'On-Site Visit & Inspection',
    'srv3.desc': 'Check out a villa before signing a lease, verify a supplier or factory, scout wedding venues, or inspect land and neighborhoods before you fly.',
    'srv3.b1': 'Unedited HD photos & walk-through video',
    'srv3.b2': 'Honest neighborhood, noise & Wi-Fi check',
    'srv3.b3': 'Written English summary report',
    'srv4.title': 'Custom Errands & Gift Delivery',
    'srv4.desc': 'Hand-deliver flowers or gifts to family, pick up left-behind luggage or documents, wait in line at offices, or handle local phone calls in Bahasa Indonesia.',
    'srv4.b1': 'Same-day option in Greater Jakarta',
    'srv4.b2': 'Custom handwritten greeting cards',
    'srv4.b3': 'Drop-off confirmation photo',
    'srv5.title': 'Consolidation & US Shipping',
    'srv5.desc': 'Send multiple Indonesian orders to my Jakarta address. I hold them free for 14 days, pack them into one sturdy box, prepare customs forms, and ship with full tracking.',
    'srv5.b1': 'DHL Express (4–6 days) & Pos EMS options',
    'srv5.b2': 'Extra bubble wrap for fragile crafts',
    'srv5.b3': 'Pass-through carrier rates, zero markup',
    'srv6.title': 'Full-Day Field Assignment',
    'srv6.desc': 'Need dedicated boots on the ground for sourcing wholesale goods in Bandung, scouting a film location, or traveling to another island?',
    'srv6.b1': 'Up to 8 hours dedicated representation',
    'srv6.b2': 'All islands covered (travel at actual cost)',
    'srv6.b3': 'Structured debrief & contact sheet',
    'calc.kicker': 'Instant Estimate',
    'calc.title': 'Know your total in USD before you commit.',
    'calc.desc': 'Convert Indonesian Rupiah prices into USD, estimate international shipping to the United States, or price a custom visit across Indonesia.',
    'calc.tabShop': 'Shopping Proxy (IDR → USD)',
    'calc.tabVisit': 'City Visit & Errand',
    'calc.idrLabel': 'Total item price in Indonesian Rupiah (Rp)',
    'calc.weightLabel': 'Estimated US shipping weight & method',
    'calc.optConsolidate': 'Consolidate multiple orders & fragile wrap',
    'calc.optConsolidateSub': 'Combine 2–5 local parcels into one protected box (+$20)',
    'calc.optVideoShop': 'Add 30-min live video inspection call',
    'calc.optVideoShopSub': 'Check items with me live on WhatsApp / Zoom (+$22)',
    'calc.regionLabel': 'Which region in Indonesia?',
    'calc.durationLabel': 'Time on location',
    'calc.optLiveCall': 'Live WhatsApp / Zoom walk-through',
    'calc.optLiveCallSub': 'Included free during your scheduled visit ($0)',
    'calc.optReport': 'Detailed 4K photo set + written PDF report',
    'calc.optReportSub': 'Measurements, pricing notes, pros/cons & Google Maps pins (+$30)',
    'calc.optRush': 'Same-day / 24-hour rush dispatch',
    'calc.optRushSub': 'Priority scheduling where available (+$35)',
    'calc.summaryTitle': 'Estimated USD Breakdown',
    'calc.summaryNote': 'No payment due now',
    'calc.totalLabel': 'Estimated Total',
    'calc.disclaimer': 'US imports under $800 often qualify for simplified customs handling, though duties depend on current US CBP rules and item category. Exact shipping & exchange rate confirmed before payment.',
    'calc.useEstimate': 'Send This Estimate as a Request',
    'cov.kicker': 'Across the Archipelago',
    'cov.title': 'Where in Indonesia do you need eyes & hands?',
    'cov.desc': 'Based in Jakarta with fast rail, road, and domestic flight access across Java, Bali, and outer islands.',
    'cov.jktBadge': 'Base Hub · $0 Travel Fee',
    'cov.jktEta': 'Same-day dispatch',
    'cov.jktTitle': 'Greater Jakarta (Jabodetabek)',
    'cov.jktDesc': 'Malls, Tanah Abang wholesale, Pasar Baru, embassies, export hubs, local pickup & gift deliveries.',
    'cov.inquire': 'Book in Jakarta →',
    'cov.baliBadge': 'Popular · Villas & Crafts',
    'cov.baliEta': '24–48 hr notice',
    'cov.baliTitle': 'Bali (Ubud, Canggu, Seminyak, Uluwatu)',
    'cov.baliDesc': 'Villa lease walk-throughs, artisan rattan & ceramic sourcing, jewelry workshops, and retreat scouting.',
    'cov.inquireBali': 'Book in Bali →',
    'cov.bdgDesc': 'Apparel factories, denim, specialty coffee, leather craft.',
    'cov.bdgTag': '+$25 travel · 3 hr rail',
    'cov.yogDesc': 'Hand-drawn batik, silverwork, teak furniture, campus errands.',
    'cov.yogTag': '+$60 travel · Java hub',
    'cov.subDesc': 'Industrial suppliers, port checks, antiques, Bromo region.',
    'cov.subTag': '+$85 travel · Port access',
    'cov.otherTitle': 'Anywhere Else in Indonesia',
    'cov.otherDesc': 'Lombok, Medan, Makassar, Labuan Bajo, Kalimantan — custom flight quote.',
    'cov.otherTag': 'Custom quote · 17,000+ islands',
    'how.kicker': 'Clear & Risk-Free',
    'how.title': 'How it works — step by step.',
    'how.desc': 'Designed for peace of mind when hiring someone across a 12-hour time zone gap.',
    'how.s1Title': 'Send the link or task',
    'how.s1Desc': 'Paste a Tokopedia/Shopee URL, a Google Maps pin, or describe what you need checked or bought in Indonesia. No commitment yet.',
    'how.s2Title': 'Approve your USD quote',
    'how.s2Desc': 'Within 2–12 hours, you receive an itemized quote in US dollars covering exact item price, service fee, travel (if any), and shipping.',
    'how.s3Title': 'Pay safely in USD',
    'how.s3Desc': 'Pay via Wise, PayPal (Goods & Services available), or debit/credit card invoice. For large orders, we split payment into milestones.',
    'how.s4Title': 'Live proof & delivery',
    'how.s4Desc': 'Watch on video or get timestamped photos, original receipts, and a tracked DHL/FedEx airway bill straight to your US address.',
    'about.badgeLine': 'Bilingual · English & Bahasa Indonesia',
    'about.kicker': 'Meet Your Local Contact',
    'about.title': 'A real person you can trust — not an anonymous warehouse.',
    'about.p1': "Hi! I'm <strong id='helper-name-inline'>Raka</strong>, your personal fixer and shopper based in Indonesia. I started this service to help Americans bridge the gap — whether you're buying something uniquely Indonesian, scoping out a Bali stay, or checking on business and family tasks from afar.",
    'about.p2': "You deal directly with me from first message to final delivery photo. Every Rupiah is photographed on the receipt, every item is checked before it leaves my hands, and if something looks sketchy or overpriced, I'll tell you honestly before you spend a dollar.",
    'about.stat1Val': '2 hrs',
    'about.stat1Lbl': 'Avg. reply time',
    'about.stat2Val': '100%',
    'about.stat2Lbl': 'Receipt transparency',
    'about.stat3Val': 'USD',
    'about.stat3Lbl': 'Wise · PayPal · Card',
    'about.waCta': 'Chat on WhatsApp',
    'about.callCta': 'Schedule a Free 10-Min Intro',
    'missions.title': 'Example requests I handle every week',
    'missions.note': 'Sample workflows · Click to request something similar',
    'm1.title': 'Multi-store Tokopedia bundle & DHL box',
    'm1.desc': 'Purchased 6 items from 4 different sellers, consolidated into one 2 kg cushioned box, and delivered in 5 business days.',
    'm1.meta': 'Fee: $25 + $20 consolidation',
    'm2.title': 'Pre-lease villa inspection & Wi-Fi check',
    'm2.desc': 'Filmed unedited 4K tour, checked construction noise next door, ran live internet speed test, saved client from a bad lease.',
    'm2.meta': 'Fee: $55 visit + travel',
    'm3.title': 'Custom leather jacket & workshop visit',
    'm3.desc': 'Visited an artisan workshop on live Zoom to confirm stitching, leather grade, and custom measurements before the final payment.',
    'm3.meta': 'Fee: $45/hr live video tour',
    'faq.kicker': 'Questions & Policies',
    'faq.title': 'Frequently asked questions.',
    'faq.desc': 'Straight answers about USD payments, customs, trust, and what can or cannot be shipped to the United States.',
    'faq.cta': 'Ask a Different Question',
    'faq1.q': 'How do I pay you in US Dollars?',
    'faq1.a': 'You can pay in USD via <strong>Wise</strong> (lowest fees &amp; instant), <strong>PayPal</strong> (including buyer-protected Goods &amp; Services), or a <strong>debit/credit card invoice</strong>. You never need to open an Indonesian bank account or deal with Rupiah wire transfers.',
    'faq2.q': "How do I know the item price wasn't marked up?",
    'faq2.a': 'For every purchase, I send you a screenshot of the exact Tokopedia/Shopee checkout screen or the physical paper receipt in Indonesian Rupiah. We convert using the agreed daily mid-market rate, and my service fee is listed on its own transparent line.',
    'faq3.q': 'What about US customs duties and prohibited items?',
    'faq3.a': 'I accurately declare contents on all DHL/FedEx/EMS customs forms. Any applicable US import duties or brokerage fees are billed by the carrier to the recipient upon arrival. I cannot ship illegal goods, counterfeit items, lithium batteries without proper hazmat approval, fresh produce, or regulated wildlife/animal products.',
    'faq4.q': 'What happens if an item is out of stock or arrives damaged from the local seller?',
    'faq4.a': 'I inspect every parcel on camera when it arrives at my Jakarta hub — before international shipping. If a local seller sends the wrong color, size, or a defective item, I handle the return/exchange inside Indonesia for you or refund the unspent portion in full.',
    'faq5.q': 'Can we hop on a quick video call before I send money?',
    'faq5.a': 'Absolutely. A quick 10-minute Zoom or WhatsApp video chat is free so you can meet me face-to-face, confirm your request details, and verify everything feels comfortable before placing an order.',
    'faq6.q': 'How do we handle the time difference (US ↔ Indonesia)?',
    'faq6.a': 'Western Indonesia Time (WIB, UTC+7) is 12 hours ahead of US Eastern Time (EST; 11 hours during Daylight Saving Time/EDT) and 15 hours ahead of Pacific Time (PST; 14 hours during PDT). Morning in Jakarta is evening on the East Coast — ideal for live video shopping calls around 7–10 PM Eastern.',
    'cta.title': 'Ready to get something done in Indonesia?',
    'cta.desc': "Send a link, a city, or a quick idea. I'll reply with a clear, no-pressure USD quote.",
    'cta.primary': 'Start a Request',
    'cta.secondary': 'Open Cost Estimator',
    'footer.tagline': 'Independent personal shopping, on-site visits, and local concierge services across Indonesia — priced simply in US Dollars.',
    'footer.servicesTitle': 'Services',
    'footer.paymentsTitle': 'Accepted Payments',
    'footer.contactTitle': 'Direct Contact',
    'footer.hours': 'Daily · 08:00–22:00 WIB',
    'footer.ownerTip': 'Independent personal shopping &amp; local concierge service · Indonesia to USA.',
    'modal.kicker': 'No Commitment Quote',
    'modal.title': 'Submit a Request',
    'modal.quoteAttached': 'Estimator Quote Attached',
    'modal.remove': 'Remove',
    'modal.name': 'Your Name',
    'modal.email': 'Email',
    'modal.usLoc': 'Your US City / State',
    'modal.idCity': 'Indonesia Location',
    'modal.service': 'Service Type',
    'modal.payPref': 'Preferred USD Payment',
    'modal.details': 'Product Links, Address, or Task Details',
    'modal.budget': 'Target Budget (USD, optional)',
    'modal.contactPref': 'Reply via',
    'modal.submit': 'Create Request Ticket',
    'modal.successTitle': 'Request Ticket Ready!',
    'modal.successDesc': 'Your summary is saved locally. Send it directly to WhatsApp or Email in one click so I can reply with your exact USD quote.',
    'modal.ticketReady': 'Ready to send',
    'modal.sendWa': 'Send via WhatsApp',
    'modal.sendEmail': 'Send via Email',
    'modal.copyBtn': 'Copy Request Summary',
    'modal.another': 'Create Another Request',
    'tickets.kicker': 'Local History',
    'tickets.title': 'Saved Requests',
    'wa.float': 'Ask on WhatsApp',
  },
  id: {
    'topbar.status': 'Menerima permintaan klien AS untuk Jakarta, Bali, Bandung & seluruh Indonesia',
    'brand.sub': 'Indonesia → AS',
    'nav.services': 'Layanan',
    'nav.estimator': 'Kalkulator Biaya',
    'nav.coverage': 'Area',
    'nav.how': 'Cara Kerja',
    'nav.faq': 'FAQ',
    'nav.cta': 'Kirim Permintaan',
    'hero.eyebrow': 'Personal Shopper & Asisten Lokal · Bayar dalam USD',
    'hero.title': 'Tangan kanan tepercaya Anda <em>langsung</em> di Indonesia.',
    'hero.lead': 'Ingin belanja di toko Indonesia yang tidak menerima kartu AS? Butuh orang untuk mengecek villa di Bali, menyurvei supplier lokal, atau mengurus keperluan di Jakarta? Kirim tugasnya, terima bukti foto & video real-time, dan bayar praktis dalam Dolar AS (USD).',
    'hero.ctaPrimary': 'Pesan Jasa Lokal',
    'hero.ctaSecondary': 'Hitung Estimasi USD',
    'hero.trust1': 'Bukti video langsung & struk asli',
    'hero.trust2': 'Wise, PayPal & kartu kredit AS',
    'hero.trust3': 'Balas dalam 2 jam',
    'hero.cardLive': 'Siap bertugas · Jakarta & Bali',
    'hero.floatTitle': 'Biaya transparan & tetap',
    'hero.floatSub': 'Mulai $25 / order · Tanpa markup tersembunyi',
    'strip.1': 'Jastip Tokopedia & Shopee',
    'strip.2': 'Survei villa & properti di Bali',
    'strip.3': 'Cari batik tulis & kerajinan lokal',
    'strip.4': 'Kopi spesialti & rempah Indonesia',
    'strip.5': 'Verifikasi pabrik & supplier',
    'strip.6': 'Suruhan lokal & kirim hadiah',
    'services.kicker': 'Layanan yang Saya Tawarkan',
    'services.title': 'Layanan praktis, tarif USD jelas.',
    'services.desc': 'Setiap tugas dilengkapi update WhatsApp real-time, foto struk asli Rupiah, dan bukti foto/video sebelum barang dikirim atau pekerjaan selesai.',
    'services.popularTag': 'Paling Populer untuk Klien AS',
    'services.bannerTitle': 'Belanja di marketplace Indonesia layaknya warga lokal.',
    'services.bannerBody': 'Tokopedia, Shopee, Blibli, butik Instagram, dan pengrajin lokal jarang menerima kartu AS atau mengirim langsung ke Amerika. Kirim tautannya — saya verifikasi penjual, bayar dalam Rupiah, inspeksi barang lewat video, kemas ulang dengan aman, lalu kirim via DHL Express atau FedEx ke alamat Anda.',
    'services.bannerCta': 'Kirim Link Belanja',
    'services.bannerCalc': 'Hitung ongkir & fee →',
    'price.flatOrder': '/ order',
    'price.perHour': '/ jam',
    'price.perVisit': '/ kunjungan',
    'price.perTask': '/ tugas',
    'price.perBox': '/ dus',
    'price.perDay': '/ hari',
    'srv.book': 'Pesan layanan ini →',
    'srv1.title': 'Personal Shopping & Jastip',
    'srv1.desc': 'Belanja apa saja di Tokopedia, Shopee, mall, atau butik lokal dengan pembayaran Indonesia, lalu saya cek dan kirim ke AS.',
    'srv1.b1': 'Foto struk asli Rupiah',
    'srv1.b2': 'Verifikasi penjual & bantu negosiasi harga',
    'srv1.b3': 'Order di atas $250 dikenakan biaya jasa 10%',
    'srv2.title': 'Live Video Shopping Tour',
    'srv2.desc': 'Belanja langsung via WhatsApp Video atau Zoom saat saya keliling Grand Indonesia, Pasar Baru, Tanah Abang, atau Pasar Ubud.',
    'srv2.b1': 'Bantu menerjemahkan & menawar harga',
    'srv2.b2': 'Cek detail bahan, ukuran & kualitas',
    'srv2.b3': 'Bisa langsung beli & gabung pengiriman',
    'srv3.title': 'Kunjungan & Inspeksi Lokasi',
    'srv3.desc': 'Cek villa sebelum sewa, verifikasi pabrik/supplier, survei venue acara, atau cek kondisi lingkungan sebelum Anda terbang ke Indonesia.',
    'srv3.b1': 'Foto HD & video walkthrough asli',
    'srv3.b2': 'Cek jujur kebisingan & kecepatan Wi-Fi',
    'srv3.b3': 'Laporan ringkas dalam Bahasa Inggris',
    'srv4.title': 'Tugas Harian & Pengiriman Hadiah',
    'srv4.desc': 'Mengantarkan bunga atau kado ke keluarga, mengambil barang atau dokumen tertinggal, mengantre di kantor/instansi, atau menelepon pihak lokal dalam Bahasa Indonesia.',
    'srv4.b1': 'Opsi same-day untuk Jabodetabek',
    'srv4.b2': 'Kartu ucapan tulisan tangan',
    'srv4.b3': 'Foto bukti serah terima',
    'srv5.title': 'Konsolidasi & Kirim ke AS',
    'srv5.desc': 'Kirim beberapa paket lokal ke alamat saya di Jakarta. Gratis penyimpanan hingga 14 hari, digabung ke dalam satu dus kokoh, lengkap dengan dokumen bea cukai dan nomor resi.',
    'srv5.b1': 'Opsi DHL Express (4–6 hari) & Pos EMS',
    'srv5.b2': 'Bubble wrap ekstra untuk barang pecah belah',
    'srv5.b3': 'Tarif kurir asli tanpa markup',
    'srv6.title': 'Tugas Lapangan Seharian Penuh',
    'srv6.desc': 'Butuh perwakilan khusus di lapangan untuk sourcing grosir di Bandung, riset lokasi syuting, atau perjalanan ke pulau lain?',
    'srv6.b1': 'Hingga 8 jam pendampingan penuh',
    'srv6.b2': 'Jangkauan seluruh Indonesia (biaya perjalanan sesuai tagihan asli)',
    'srv6.b3': 'Rangkuman hasil & daftar kontak',
    'calc.kicker': 'Estimasi Instan',
    'calc.title': 'Ketahui total biaya dalam USD sebelum memesan.',
    'calc.desc': 'Konversi harga Rupiah ke USD, estimasi ongkir internasional ke AS, atau hitung biaya kunjungan ke berbagai kota di Indonesia.',
    'calc.tabShop': 'Jastip Belanja (IDR → USD)',
    'calc.tabVisit': 'Kunjungan & Tugas Lokal',
    'calc.idrLabel': 'Total harga barang dalam Rupiah (Rp)',
    'calc.weightLabel': 'Estimasi berat & metode kirim ke AS',
    'calc.optConsolidate': 'Gabung paket & packing ekstra aman',
    'calc.optConsolidateSub': 'Konsolidasi 2–5 paket lokal jadi 1 dus aman (+$20)',
    'calc.optVideoShop': 'Tambah live video cek barang (30 menit)',
    'calc.optVideoShopSub': 'Cek kondisi barang langsung via WhatsApp / Zoom (+$22)',
    'calc.regionLabel': 'Kota / wilayah di Indonesia?',
    'calc.durationLabel': 'Durasi di lokasi',
    'calc.optLiveCall': 'Live video walkthrough via WA / Zoom',
    'calc.optLiveCallSub': 'Sudah termasuk gratis selama jadwal kunjungan ($0)',
    'calc.optReport': 'Foto 4K lengkap + laporan PDF tertulis',
    'calc.optReportSub': 'Ukuran, catatan harga, kelebihan/kekurangan & pin Maps (+$30)',
    'calc.optRush': 'Penjadwalan prioritas (hari yang sama / dalam 24 jam)',
    'calc.optRushSub': 'Penjadwalan prioritas bila tersedia (+$35)',
    'calc.summaryTitle': 'Rincian Estimasi USD',
    'calc.summaryNote': 'Belum perlu bayar sekarang',
    'calc.totalLabel': 'Estimasi Total',
    'calc.disclaimer': 'Aturan bea masuk AS bergantung pada kategori barang dan regulasi CBP terkini. Nilai kurs & ongkir pasti akan dikonfirmasi sebelum pembayaran.',
    'calc.useEstimate': 'Kirim Estimasi Ini sebagai Pesanan',
    'cov.kicker': 'Seluruh Nusantara',
    'cov.title': 'Di daerah mana Anda butuh bantuan?',
    'cov.desc': 'Berbasis di Jakarta dengan akses cepat kereta, darat, dan penerbangan domestik ke Jawa, Bali, dan pulau lainnya.',
    'cov.jktBadge': 'Pusat · Biaya Transport $0',
    'cov.jktEta': 'Bisa hari yang sama',
    'cov.jktTitle': 'Jakarta & Jabodetabek',
    'cov.jktDesc': 'Mall, grosir Tanah Abang, Pasar Baru, kedutaan, pusat ekspor, ambil barang & antar kado.',
    'cov.inquire': 'Pesan di Jakarta →',
    'cov.baliBadge': 'Populer · Villa & Kerajinan',
    'cov.baliEta': 'Info 24–48 jam sebelumnya',
    'cov.baliTitle': 'Bali (Ubud, Canggu, Seminyak, Uluwatu)',
    'cov.baliDesc': 'Survei villa sebelum sewa, sourcing rotan & keramik, workshop perhiasan, dan survei venue.',
    'cov.inquireBali': 'Pesan di Bali →',
    'cov.bdgDesc': 'Pabrik pakaian, denim, kopi spesialti, kerajinan kulit.',
    'cov.bdgTag': '+$25 transport · 3 jam kereta',
    'cov.yogDesc': 'Batik tulis, perak, furnitur jati, keperluan kampus.',
    'cov.yogTag': '+$60 transport · Hub Jawa',
    'cov.subDesc': 'Supplier industri, cek pelabuhan, barang antik, area Bromo.',
    'cov.subTag': '+$85 transport · Akses pelabuhan',
    'cov.otherTitle': 'Daerah Lain di Indonesia',
    'cov.otherDesc': 'Lombok, Medan, Makassar, Labuan Bajo, Kalimantan — biaya penerbangan dihitung transparan.',
    'cov.otherTag': 'Penawaran khusus · 17.000+ pulau',
    'how.kicker': 'Jelas & Minim Risiko',
    'how.title': 'Cara kerja layanan ini.',
    'how.desc': 'Dirancang agar aman dan nyaman walau beda zona waktu 12 jam.',
    'how.s1Title': 'Kirim link atau tugas',
    'how.s1Desc': 'Tempel tautan Tokopedia/Shopee, titik Google Maps, atau jelaskan barang/lokasi yang perlu dibeli atau dicek di Indonesia. Belum ada komitmen biaya.',
    'how.s2Title': 'Setujui rincian USD',
    'how.s2Desc': 'Dalam 2–12 jam, Anda menerima penawaran lengkap dalam USD mencakup harga barang, fee jasa, transport, dan ongkir.',
    'how.s3Title': 'Bayar aman dalam USD',
    'how.s3Desc': 'Bayar aman lewat Wise, PayPal (tersedia Goods & Services), atau invoice kartu debit/kredit AS. Untuk pesanan besar, pembayaran dapat dibagi bertahap.',
    'how.s4Title': 'Bukti langsung & resi',
    'how.s4Desc': 'Pantau lewat video call atau terima foto bertanda waktu (timestamp), struk asli, dan resi DHL/FedEx hingga ke alamat Anda di AS.',
    'about.badgeLine': 'Bilingual · English & Bahasa Indonesia',
    'about.kicker': 'Kenalan dengan Kontak Lokal Anda',
    'about.title': 'Ditangani langsung oleh orang nyata — bukan gudang anonim.',
    'about.p1': "Halo! Saya <strong id='helper-name-inline'>Raka</strong>, asisten lokal dan personal shopper yang berbasis di Indonesia. Layanan ini saya hadirkan untuk membantu klien dari Amerika — mulai dari berbelanja produk khas Indonesia, menyurvei villa di Bali, hingga mengurus keperluan bisnis atau keluarga dari jarak jauh.",
    'about.p2': 'Anda berkomunikasi langsung dengan saya dari pesan pertama hingga bukti pengiriman akhir. Setiap pengeluaran Rupiah dilengkapi foto struk asli, setiap barang diperiksa sebelum dikirim, dan jika ada penjual yang mencurigakan atau terlalu mahal, saya akan memberi tahu Anda secara jujur sebelum Anda mengeluarkan uang.',
    'about.stat1Val': '2 jam',
    'about.stat1Lbl': 'Rata-rata balas pesan',
    'about.stat2Val': '100%',
    'about.stat2Lbl': 'Struk asli transparan',
    'about.stat3Val': 'USD',
    'about.stat3Lbl': 'Wise · PayPal · Kartu',
    'about.waCta': 'Chat via WhatsApp',
    'about.callCta': 'Jadwalkan Intro 10 Menit Gratis',
    'missions.title': 'Contoh permintaan yang sering ditangani',
    'missions.note': 'Contoh skenario · Klik untuk pesan serupa',
    'm1.title': 'Gabungan 4 toko Tokopedia & dus DHL',
    'm1.desc': 'Beli 6 item dari 4 penjual berbeda, digabung jadi 1 dus 2 kg berpelindung, sampai di AS dalam 5 hari kerja.',
    'm1.meta': 'Fee: $25 + $20 konsolidasi',
    'm2.title': 'Survei villa sebelum sewa & tes Wi-Fi',
    'm2.desc': 'Video 4K tanpa edit, cek kebisingan proyek sekitar, tes kecepatan internet langsung, serta membantu klien menghindari kontrak villa yang bermasalah.',
    'm2.meta': 'Fee: $55 kunjungan + transport',
    'm3.title': 'Jaket kulit custom & kunjungan workshop',
    'm3.desc': 'Kunjungan ke pengrajin via live Zoom untuk memastikan jahitan, kualitas kulit, dan ukuran custom sebelum pelunasan akhir.',
    'm3.meta': 'Fee: $45/jam live video tour',
    'faq.kicker': 'Pertanyaan & Kebijakan',
    'faq.title': 'Pertanyaan yang sering diajukan.',
    'faq.desc': 'Jawaban jujur soal pembayaran USD, bea cukai, kepercayaan, dan barang yang boleh/tidak boleh dikirim ke AS.',
    'faq.cta': 'Tanyakan Hal Lain',
    'faq1.q': 'Bagaimana cara membayar dalam Dolar AS (USD)?',
    'faq1.a': 'Anda bisa membayar dalam USD lewat <strong>Wise</strong> (biaya terendah &amp; cepat), <strong>PayPal</strong> (mendukung perlindungan pembeli Goods &amp; Services), atau <strong>invoice kartu debit/kredit AS</strong>. Tidak perlu rekening Indonesia.',
    'faq2.q': 'Bagaimana memastikan harga barang tidak di-markup?',
    'faq2.a': 'Setiap pembelian dilengkapi screenshot checkout Tokopedia/Shopee atau foto struk asli dalam Rupiah. Konversi memakai kurs harian yang disepakati, dan fee jasa ditulis terpisah secara transparan.',
    'faq3.q': 'Bagaimana dengan bea cukai AS dan barang terlarang?',
    'faq3.a': 'Isi paket dideklarasikan secara akurat pada formulir DHL/FedEx/EMS. Bea masuk atau biaya impor AS (jika ada) dibayarkan oleh penerima kepada kurir. Saya tidak dapat mengirim barang ilegal, barang palsu, baterai lithium tanpa izin khusus (hazmat), bahan makanan segar, maupun produk satwa liar yang dilindungi.',
    'faq4.q': 'Bagaimana jika barang habis atau rusak dari penjual lokal?',
    'faq4.a': 'Semua barang diperiksa lewat kamera saat tiba di Jakarta sebelum dikirim ke AS. Jika salah warna/ukuran atau cacat, saya urus retur/tukar di dalam Indonesia atau refund penuh dana barang.',
    'faq5.q': 'Bisa video call sebentar sebelum transfer uang?',
    'faq5.a': 'Tentu bisa! Sesi Zoom atau WhatsApp video 10 menit gratis agar kita bisa kenalan langsung dan memastikan detail permintaan Anda jelas.',
    'faq6.q': 'Bagaimana mengatur beda waktu AS ↔ Indonesia?',
    'faq6.a': 'Waktu Indonesia Barat (WIB, UTC+7) lebih cepat 12 jam dari US Eastern Time (EST; 11 jam saat Daylight Saving Time/EDT) dan 15 jam dari Pacific Time (PST; 14 jam saat PDT). Pagi di Jakarta = malam di Pantai Timur AS — ideal untuk sesi live shopping sekitar pukul 19.00–22.00 EST.',
    'cta.title': 'Butuh bantuan untuk urusan di Indonesia?',
    'cta.desc': 'Kirim link, nama kota, atau ide singkat. Saya balas dengan estimasi USD yang jelas tanpa komitmen.',
    'cta.primary': 'Kirim Permintaan',
    'cta.secondary': 'Buka Kalkulator Biaya',
    'footer.tagline': 'Layanan personal shopping, kunjungan lapangan, dan asisten lokal independen di seluruh Indonesia — dengan tarif jelas dalam Dolar AS.',
    'footer.servicesTitle': 'Layanan',
    'footer.paymentsTitle': 'Pembayaran Diterima',
    'footer.contactTitle': 'Kontak Langsung',
    'footer.hours': 'Setiap hari · 08.00–22.00 WIB',
    'footer.ownerTip': 'Layanan personal shopping &amp; asisten lokal independen · Indonesia ke AS.',
    'modal.kicker': 'Penawaran Tanpa Komitmen',
    'modal.title': 'Kirim Permintaan',
    'modal.quoteAttached': 'Estimasi Kalkulator Terlampir',
    'modal.remove': 'Hapus',
    'modal.name': 'Nama Anda',
    'modal.email': 'Email',
    'modal.usLoc': 'Kota / State AS',
    'modal.idCity': 'Lokasi di Indonesia',
    'modal.service': 'Jenis Layanan',
    'modal.payPref': 'Pilihan Pembayaran USD',
    'modal.details': 'Link Produk, Alamat, atau Detail Tugas',
    'modal.budget': 'Perkiraan Anggaran (USD, opsional)',
    'modal.contactPref': 'Balas melalui',
    'modal.submit': 'Buat Tiket Permintaan',
    'modal.successTitle': 'Tiket Permintaan Siap!',
    'modal.successDesc': 'Ringkasan tersimpan secara lokal. Kirim langsung ke WhatsApp atau Email dalam 1 klik agar segera saya balas dengan estimasi USD.',
    'modal.ticketReady': 'Siap dikirim',
    'modal.sendWa': 'Kirim via WhatsApp',
    'modal.sendEmail': 'Kirim via Email',
    'modal.copyBtn': 'Salin Ringkasan',
    'modal.another': 'Buat Permintaan Baru',
    'tickets.kicker': 'Riwayat Lokal',
    'tickets.title': 'Permintaan Tersimpan',
    'wa.float': 'Tanya di WhatsApp',
  }
};

/* ==========================================================================
   State
   ========================================================================== */
let currentLang = localStorage.getItem('indopick_lang') || 'en';
let calcMode = 'shopping'; // 'shopping' | 'visit'
let currentEstimate = { summaryText: '', totalUsd: 0, serviceLabel: 'Personal Shopping & Proxy', city: 'Jakarta & Jabodetabek' };
let attachedQuote = null;
const TICKETS_KEY = 'indopick_tickets_v1';

/* ==========================================================================
   Helpers
   ========================================================================== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function formatUsd(val) {
  return '$' + Number(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatIdr(val) {
  return 'Rp ' + Math.round(Number(val) || 0).toLocaleString('en-US');
}

function waUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function mailtoUrl(subject, body) {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function showToast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { el.hidden = true; }, 2800);
}

/* ==========================================================================
   Apply Site Config & Live Indonesia Clock
   ========================================================================== */
function applyConfig() {
  $('#rate-display').textContent = `1 USD ≈ Rp ${SITE_CONFIG.usdToIdrRate.toLocaleString('en-US')}`;
  $('#helper-location-line').textContent = SITE_CONFIG.baseLocation;
  const nameInline = $('#helper-name-inline');
  if (nameInline) nameInline.textContent = SITE_CONFIG.helperName;

  const emailEl = $('#footer-email');
  emailEl.textContent = SITE_CONFIG.email;
  emailEl.href = `mailto:${SITE_CONFIG.email}`;

  const defaultWaMsg = `Hi ${SITE_CONFIG.helperName}! I found ${SITE_CONFIG.brandName} and have a quick request in Indonesia.`;
  const waHref = waUrl(defaultWaMsg);
  $('#footer-wa').href = waHref;
  $('#about-whatsapp-btn').href = waHref;
  $('#floating-wa').href = waHref;

  $('#footer-brand-name').textContent = SITE_CONFIG.brandName;
  $('#year-now').textContent = new Date().getFullYear();
}

function updateIndonesiaClock() {
  try {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(now);
    $('#live-id-time').textContent = `Jakarta ${formatted} WIB`;
  } catch {
    $('#live-id-time').textContent = 'Jakarta (UTC+7)';
  }
}

/* ==========================================================================
   Language Switcher
   ========================================================================== */
function applyLanguage(lang) {
  currentLang = lang === 'id' ? 'id' : 'en';
  localStorage.setItem('indopick_lang', currentLang);
  document.documentElement.lang = currentLang;

  const dict = I18N[currentLang];
  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Restore editable helper name and localized location inside translated view
  const nameInline = $('#helper-name-inline');
  if (nameInline) nameInline.textContent = SITE_CONFIG.helperName;
  const locLine = $('#helper-location-line');
  if (locLine) locLine.textContent = currentLang === 'id' ? SITE_CONFIG.baseLocationId : SITE_CONFIG.baseLocation;

  $$('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
  });

  recalc();
}

/* ==========================================================================
   Cost Estimator (Shopping Proxy + On-Site Visit)
   ========================================================================== */
function recalc() {
  const linesEl = $('#summary-lines');
  const totalEl = $('#summary-total-usd');
  const lines = [];
  let total = 0;

  if (calcMode === 'shopping') {
    const idrRaw = Math.max(0, Number($('#idr-amount').value) || 0);
    const itemUsd = idrRaw / SITE_CONFIG.usdToIdrRate;
    const isPercent = itemUsd > 250;
    const serviceFee = isPercent
      ? itemUsd * SITE_CONFIG.shoppingPercentAbove250
      : (idrRaw > 0 ? SITE_CONFIG.minShoppingFeeUsd : 0);

    const shipSelect = $('#ship-weight');
    const shipUsd = Number(shipSelect.value) || 0;
    const shipLabel = shipSelect.options[shipSelect.selectedIndex]?.dataset.label || 'Shipping';
    const consolidate = $('#opt-consolidate').checked ? 20 : 0;
    const liveCheck = $('#opt-video-shop').checked ? 22 : 0;

    total = itemUsd + serviceFee + shipUsd + consolidate + liveCheck;

    lines.push({
      label: currentLang === 'id' ? `Harga barang (${formatIdr(idrRaw)})` : `Item cost (${formatIdr(idrRaw)})`,
      val: formatUsd(itemUsd),
    });
    lines.push({
      label: currentLang === 'id'
        ? (isPercent ? 'Biaya jasa proxy (10%)' : 'Biaya jasa proxy (flat)')
        : (isPercent ? 'Proxy service fee (10%)' : 'Proxy service fee (flat)'),
      val: formatUsd(serviceFee),
    });
    lines.push({
      label: shipLabel,
      val: formatUsd(shipUsd),
    });
    if (consolidate > 0) {
      lines.push({
        label: currentLang === 'id' ? 'Konsolidasi & packing aman' : 'Consolidation & fragile wrap',
        val: formatUsd(consolidate),
      });
    }
    if (liveCheck > 0) {
      lines.push({
        label: currentLang === 'id' ? 'Live video cek barang (30 mnt)' : '30-min live video inspection',
        val: formatUsd(liveCheck),
      });
    }

    currentEstimate = {
      totalUsd: total,
      serviceLabel: 'Personal Shopping & Proxy',
      city: 'Jakarta & Jabodetabek',
      summaryText: [
        `Mode: Shopping Proxy (IDR → USD)`,
        ...lines.map((l) => `• ${l.label}: ${l.val}`),
        `Estimated Total: ${formatUsd(total)} USD`,
      ].join('\n'),
    };
  } else {
    const regionSelect = $('#visit-region');
    const travelUsd = Number(regionSelect.value) || 0;
    const regionName = regionSelect.options[regionSelect.selectedIndex]?.dataset.name || 'Indonesia';

    const durSelect = $('#visit-duration');
    const baseUsd = Number(durSelect.value) || 0;
    const durName = durSelect.options[durSelect.selectedIndex]?.dataset.name || 'Visit';

    const reportUsd = $('#opt-report').checked ? 30 : 0;
    const rushUsd = $('#opt-rush').checked ? 35 : 0;

    total = baseUsd + travelUsd + reportUsd + rushUsd;

    lines.push({ label: durName, val: formatUsd(baseUsd) });
    lines.push({
      label: currentLang === 'id' ? `Transport: ${regionName}` : `Travel: ${regionName}`,
      val: formatUsd(travelUsd),
    });
    if ($('#opt-live-call').checked) {
      lines.push({
        label: currentLang === 'id' ? 'Live WA / Zoom walkthrough' : 'Live WA / Zoom walk-through',
        val: '$0.00',
      });
    }
    if (reportUsd > 0) {
      lines.push({
        label: currentLang === 'id' ? 'Foto 4K + laporan PDF' : '4K photo set + PDF report',
        val: formatUsd(reportUsd),
      });
    }
    if (rushUsd > 0) {
      lines.push({
        label: currentLang === 'id' ? 'Jadwal cepat (24 jam)' : 'Same-day / 24h rush',
        val: formatUsd(rushUsd),
      });
    }

    currentEstimate = {
      totalUsd: total,
      serviceLabel: baseUsd >= 160 ? 'Full-Day Field Assignment' : 'On-Site Visit & Inspection',
      city: regionName,
      summaryText: [
        `Mode: On-Site Visit & Errand`,
        ...lines.map((l) => `• ${l.label}: ${l.val}`),
        `Estimated Total: ${formatUsd(total)} USD`,
      ].join('\n'),
    };
  }

  linesEl.innerHTML = lines
    .map((l) => `<div class="summary-line"><span class="lbl">${l.label}</span><span class="val">${l.val}</span></div>`)
    .join('');
  totalEl.textContent = formatUsd(total);
}

/* ==========================================================================
   Request Drawer & Local Ticket Storage
   ========================================================================== */
function getTickets() {
  try {
    return JSON.parse(localStorage.getItem(TICKETS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveTickets(list) {
  localStorage.setItem(TICKETS_KEY, JSON.stringify(list));
  updateTicketBadge();
}

function updateTicketBadge() {
  const count = getTickets().length;
  const badge = $('#ticket-count');
  badge.textContent = String(count);
  badge.hidden = count === 0;
}

function openRequestDrawer({ service = '', city = '', note = '', quote = null } = {}) {
  closeAllDrawers();
  $('#request-backdrop').hidden = false;
  $('#request-drawer').hidden = false;
  $('#request-form-view').hidden = false;
  $('#request-success-view').hidden = true;
  $('#form-error').hidden = true;
  document.body.style.overflow = 'hidden';

  if (service) {
    const sel = $('#req-service');
    const exists = Array.from(sel.options).some((o) => o.value === service);
    sel.value = exists ? service : 'General Request';
  }
  if (city) $('#req-id-city').value = city;
  if (note) $('#req-details').value = note;

  if (quote) {
    attachedQuote = quote;
    $('#attached-quote').hidden = false;
    $('#attached-quote-text').textContent = quote.summaryText;
    if (!$('#req-budget').value) $('#req-budget').value = formatUsd(quote.totalUsd);
  } else if (!attachedQuote) {
    $('#attached-quote').hidden = true;
  }

  setTimeout(() => $('#req-name')?.focus(), 80);
}

function closeAllDrawers() {
  $('#request-backdrop').hidden = true;
  $('#request-drawer').hidden = true;
  $('#tickets-drawer').hidden = true;
  document.body.style.overflow = '';
}

function openTicketsDrawer() {
  closeAllDrawers();
  renderTicketsList();
  $('#request-backdrop').hidden = false;
  $('#tickets-drawer').hidden = false;
  document.body.style.overflow = 'hidden';
}

function renderTicketsList() {
  const list = getTickets();
  const container = $('#tickets-list');
  if (!list.length) {
    container.innerHTML = `<div class="ticket-empty">${
      currentLang === 'id'
        ? 'Belum ada permintaan tersimpan. Klik "Kirim Permintaan" untuk membuat ringkasan pertama Anda.'
        : 'No saved requests yet. Click "Start a Request" to generate your first itemized quote ticket.'
    }</div>`;
    return;
  }

  container.innerHTML = list.map((t) => `
    <div class="ticket-item">
      <div class="ticket-item-top">
        <strong>${t.id} · ${escapeHtml(t.service)}</strong>
        <small>${escapeHtml(t.date)}</small>
      </div>
      <p>${escapeHtml(t.details.slice(0, 140))}${t.details.length > 140 ? '…' : ''}</p>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <a class="btn btn-primary btn-sm" href="${waUrl(t.summary)}" target="_blank" rel="noopener">WhatsApp</a>
        <a class="btn btn-secondary btn-sm" href="${mailtoUrl(`${SITE_CONFIG.brandName} Request ${t.id} - ${t.service}`, t.summary)}">Email</a>
        <button type="button" class="btn btn-ghost btn-sm" data-copy-id="${t.id}">${currentLang === 'id' ? 'Salin' : 'Copy'}</button>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('[data-copy-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = getTickets().find((item) => item.id === btn.dataset.copyId);
      if (found) copyText(found.summary);
    });
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(currentLang === 'id' ? 'Ringkasan berhasil disalin!' : 'Summary copied to clipboard!');
    }).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
  showToast(currentLang === 'id' ? 'Ringkasan berhasil disalin!' : 'Summary copied to clipboard!');
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
function initEvents() {
  // Header shadow on scroll
  window.addEventListener('scroll', () => {
    $('#site-header').classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  // Mobile menu toggle
  const menuBtn = $('#mobile-menu-btn');
  const mobileDrawer = $('#mobile-drawer');
  menuBtn.addEventListener('click', () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });
  mobileDrawer.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Language switcher
  $$('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Calculator tabs
  $$('.calc-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      calcMode = tab.dataset.calcTab;
      $$('.calc-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      $('#panel-shopping').hidden = calcMode !== 'shopping';
      $('#panel-visit').hidden = calcMode !== 'visit';
      recalc();
    });
  });

  // Preset IDR chips
  $$('.preset-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('.preset-chips .chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      $('#idr-amount').value = chip.dataset.idr;
      recalc();
    });
  });

  // Recalc listeners
  ['#idr-amount', '#ship-weight', '#opt-consolidate', '#opt-video-shop', '#visit-region', '#visit-duration', '#opt-live-call', '#opt-report', '#opt-rush']
    .forEach((sel) => {
      const el = $(sel);
      if (!el) return;
      el.addEventListener('input', recalc);
      el.addEventListener('change', recalc);
    });

  $('#idr-amount').addEventListener('input', () => {
    const val = $('#idr-amount').value;
    $$('.preset-chips .chip').forEach((c) => c.classList.toggle('is-active', c.dataset.idr === val));
  });

  // Send Estimator Quote into Request Drawer
  $('#use-estimate-btn').addEventListener('click', () => {
    openRequestDrawer({
      service: currentEstimate.serviceLabel,
      city: currentEstimate.city,
      quote: { ...currentEstimate },
    });
  });

  // Remove attached quote
  $('#remove-quote-btn').addEventListener('click', () => {
    attachedQuote = null;
    $('#attached-quote').hidden = true;
  });

  // Open request buttons across the page
  $$('[data-open-request]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openRequestDrawer({
        service: btn.dataset.openRequest || '',
        city: btn.dataset.city || '',
        note: btn.dataset.note || '',
      });
    });
  });

  // Saved tickets drawer
  $('#open-tickets-btn').addEventListener('click', openTicketsDrawer);
  $('#close-tickets-btn').addEventListener('click', closeAllDrawers);
  $('#close-request-btn').addEventListener('click', closeAllDrawers);
  $('#request-backdrop').addEventListener('click', closeAllDrawers);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDrawers();
  });

  // Request Form Submit
  $('#request-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#req-name').value.trim();
    const email = $('#req-email').value.trim();
    const usLoc = $('#req-us-location').value.trim() || 'Not specified';
    const idCity = $('#req-id-city').value.trim() || 'Indonesia';
    const service = $('#req-service').value;
    const payPref = $('#req-pay').value;
    const details = $('#req-details').value.trim();
    const budget = $('#req-budget').value.trim() || (attachedQuote ? formatUsd(attachedQuote.totalUsd) : 'To be quoted');
    const contactPref = $('#req-contact-pref').value;
    const errEl = $('#form-error');

    if (!name || !email || !details) {
      errEl.textContent = currentLang === 'id'
        ? 'Mohon lengkapi nama, email, dan detail permintaan Anda.'
        : 'Please fill in your name, email, and task or product details.';
      errEl.hidden = false;
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errEl.textContent = currentLang === 'id'
        ? 'Format email belum valid.'
        : 'Please enter a valid email address.';
      errEl.hidden = false;
      return;
    }

    errEl.hidden = true;
    const id = 'IP-' + Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const lines = [
      `[${SITE_CONFIG.brandName} Request ${id}]`,
      `Name: ${name}`,
      `Email: ${email}`,
      `US Location: ${usLoc}`,
      `Indonesia Area: ${idCity}`,
      `Service: ${service}`,
      `Preferred Payment: ${payPref}`,
      `Reply via: ${contactPref}`,
      `Target Budget (USD): ${budget}`,
      ``,
      `Details / Links:`,
      details,
    ];

    if (attachedQuote) {
      lines.push('', '--- Attached Estimate ---', attachedQuote.summaryText);
    }

    const summary = lines.join('\n');
    const record = { id, date: dateStr, name, service, idCity, details, summary };
    const existing = getTickets();
    saveTickets([record, ...existing].slice(0, 15));

    $('#ticket-id-display').textContent = id;
    $('#ticket-summary-pre').textContent = summary;
    $('#send-wa-link').href = waUrl(summary);
    $('#send-email-link').href = mailtoUrl(`${SITE_CONFIG.brandName} Request ${id} — ${service}`, summary);

    $('#copy-ticket-btn').onclick = () => copyText(summary);
    $('#new-request-btn').onclick = () => {
      attachedQuote = null;
      $('#attached-quote').hidden = true;
      $('#request-form').reset();
      $('#request-form-view').hidden = false;
      $('#request-success-view').hidden = true;
    };

    $('#request-form-view').hidden = true;
    $('#request-success-view').hidden = false;
    showToast(currentLang === 'id' ? `Tiket ${id} siap dikirim!` : `Ticket ${id} created!`);
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */
applyConfig();
updateIndonesiaClock();
setInterval(updateIndonesiaClock, 30000);
updateTicketBadge();
applyLanguage(currentLang);
initEvents();
