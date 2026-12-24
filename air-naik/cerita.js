// Jalan cerita AIR NAIK. Ubah teks dan kesan di sini sahaja.
// pilihan: i ikon, t teks, d duit, p parit, h percaya (hati), b tanda khas, k [watak pembalas, kata balas]
window.WATAK={dayang:['Dayang','23, penduduk Batu 7'],iman:['Iman','21, rider'],samad:['Pak Samad','68, penduduk lama'],devi:['Puan Devi','peniaga gerai'],lim:['Lim','jurutera parit'],pemaju:['Wakil pemaju','projek 200 rumah'],normah:['Puan Normah','rumah masuk air tiga kali'],wartawan:['Sara','wartawan']};
window.CERITA=[
{bulan:'Januari',w:'dayang',kata:'Rumah aku masuk air lagi. Kau orang datang, ambil gambar, hilang. Kali ni apa beza?',pilihan:[
 {i:'ramai',t:'Datang malam tu juga. Tak bawa jurugambar.',d:0,p:0,h:12,k:['normah','Okey, kau datang. Tapi datang saja tak surutkan air.']},
 {i:'cuci',t:'Upah orang cuci parit tersumbat minggu ini.',d:-20,p:12,h:4,k:['samad','Bersih memang bersih. Tapi parit tu tetap kecil.']},
 {i:'hebah',t:'Keluarkan kenyataan: "Keadaan terkawal."',d:0,p:0,h:-12,k:['dayang','Terkawal? Peti ais aku terapung.']}],
 fakta:['Penduduk Kampung Jalan Kebun kata banjir dulu sekitar sekali setahun, sekarang ada tahun sampai empat atau lima kali.','FMT, 26 Nov 2026','https://www.freemalaysiatoday.com/category/bahasa/tempatan/2026/11/26/banjir-hingga-5-kali-setahun-penduduk-jalan-kebun-gesa-tindakan']},
{bulan:'Februari',w:'samad',kata:'Sejak saya duduk sini, parit ni tak pernah dilebarkan. Rumah makin banyak, parit sama saja.',pilihan:[
 {i:'surat',t:'Jalan kaki dengan penduduk, peta setiap parit.',d:-10,p:5,h:9,k:['iman','Peta cantik. Bila nak mula korek?']},
 {i:'jentera',t:'Terus korek parit yang paling teruk.',d:-30,p:17,h:3,k:['devi','Kenapa parit sana dulu? Belakang gerai saya bila?']},
 {i:'hebah',t:'Tunggu kajian penuh siap dulu.',d:0,p:0,h:-8,k:['samad','Kajian dah banyak. Air tak baca kajian.']}],
 fakta:['Seorang penduduk berusia 71 tahun beritahu FMT parit di situ tak pernah dibesarkan, dilebarkan atau didalamkan.','FMT, 26 Nov 2026','https://www.freemalaysiatoday.com/category/bahasa/tempatan/2026/11/26/banjir-hingga-5-kali-setahun-penduduk-jalan-kebun-gesa-tindakan']},
{bulan:'Mac',w:'lim',kata:'Masalah besar: parit utama lalu atas tanah persendirian. Kita tak boleh korek ikut suka.',pilihan:[
 {i:'percaya',t:'Runding dengan tuan tanah, satu demi satu.',d:-10,p:8,h:6,k:['dayang','Lambat gila. Tapi sekurang-kurangnya tak ada orang kena paksa.']},
 {i:'surat',t:'Minta negeri ambil tanah dan jadikan rizab parit.',d:-5,p:0,h:-2,b:'rizab',k:['samad','Tanah pusaka saya kena ambil? Bincang elok-elok dulu.']},
 {i:'jentera',t:'Korek sekarang. Urusan surat kemudian.',d:-30,p:15,h:-14,k:['normah','Esok lusa mahkamah hentikan kerja, siapa nak jawab?']}],
 fakta:['Status tanah memang antara halangan utama. Ahli majlis mencadangkan negeri ambil tanah secara rundingan dan mewartakannya di bawah JPS.','Media Selangor, 10 Dis 2026','https://mediaselangor.com/en/2026/12/411970']},
{ribut:45,bulan:'April'},
{bulan:'Mei',bahas:1,w:'normah',kata:'Cukai kami bayar, rumah kami jadi kolam! Majlis buat apa sebenarnya?',pilihan:[
 {i:'percaya',t:'"Marah Puan betul. Ini yang lambat, dan ini tarikh siapnya."',d:0,p:0,h:12,k:['normah','Saya simpan tarikh tu. Kalau lari, saya cari awak.']},
 {i:'surat',t:'"Tanah kampung bukan bawah kami."',d:0,p:0,h:-12,k:['dayang','Betul pun. Tapi orang tengah basah tak nak dengar siapa punya fail.']},
 {i:'hebah',t:'"Ini senarai siapa jaga apa. Saya kejar semua."',d:0,p:3,h:7,k:['iman','Akhirnya ada orang terangkan. Selama ni ingat semua bawah majlis.']}],
 fakta:['Sebahagian kampung tradisi di bawah kuasa pihak berkuasa luar bandar, dan majlis bandaraya hanya selenggara jalan tertentu di situ.','Media Selangor, 10 Dis 2026','https://mediaselangor.com/en/2026/12/411970']},
{bulan:'Jun',w:'pemaju',kata:'200 rumah baharu di tanah kosong tu. Majlis dapat caruman RM40 ribu untuk parit. Setuju?',pilihan:[
 {i:'duit',t:'Luluskan. Kita perlukan duit parit.',d:40,p:-17,h:-7,k:['samad','Tanah kosong tu yang selama ni minum air hujan.']},
 {i:'kolam',t:'Lulus, tapi kolam takungan siap dulu.',d:10,p:8,h:4,k:['pemaju','Kos naik. Harga rumah pun naik nanti, jangan marah saya.']},
 {i:'ramai',t:'Tolak. Biar tanah tu serap air.',d:0,p:2,h:5,k:['iman','Habis, orang umur aku nak beli rumah di mana?']}],
 fakta:['Penduduk mendakwa kawasan tadahan air hilang kerana ditambak untuk perumahan. Berapa besar peranan pembangunan masih diperdebatkan.','FMT, 26 Nov dan 3 Dis 2026','https://www.freemalaysiatoday.com/category/opinion/2026/12/03/a-smart-city-with-nowhere-for-water-to-go']},
{bulan:'Julai',w:'iman',kata:'Motor aku mati tengah air. Order kena batal. Semua cerita pasal rumah, orang atas jalan siapa kisah?',pilihan:[
 {i:'amaran',t:'Pasang papan paras air dan amaran awal WhatsApp.',d:-15,p:0,h:8,b:'amaran',k:['iman','Kalau amaran tu sampai sebelum aku ambil order, aku belanja teh ais.']},
 {i:'jentera',t:'Tinggikan jalan yang selalu tenggelam.',d:-25,p:-4,h:7,k:['samad','Jalan tinggi, air turun ke rumah saya pula.']},
 {i:'hebah',t:'"Semua orang terkesan. Sabar ya."',d:0,p:0,h:-10,k:['dayang','"Sabar" tu bukan pelan.']}]},
{ribut:62,bulan:'Ogos'},
{bulan:'September',w:'devi',kata:'Longkang belakang gerai saya sumbat sebab sampah. Jujur, siapa buang? Kita juga.',pilihan:[
 {i:'ramai',t:'Gotong-royong setiap bulan dengan anak muda.',d:-5,p:9,h:8,k:['devi','Saya sediakan teh tarik. Tapi bulan depan jangan hilang.']},
 {i:'surat',t:'Saman siapa yang buang sampah.',d:10,p:5,h:-6,k:['iman','Tong sampah pun tak cukup, terus nak saman?']},
 {i:'cuci',t:'Upah kontraktor cuci setiap minggu.',d:-25,p:13,h:0,k:['dayang','Bersih. Tapi kalau kontrak tamat, kotor balik.']}]},
{bulan:'Oktober',dana:45,w:'lim',kata:'Dana RM45 ribu masuk! Tapi cukup untuk satu kerja besar sahaja. Pilih.',pilihan:[
 {i:'jentera',t:'Lebarkan parit monsun sepanjang jalan.',d:-50,p:29,h:-4,k:['devi','Jalan tutup, gerai saya kosong. Tapi buatlah betul-betul.']},
 {i:'pembetung',t:'Ganti pembetung kecil di simpang.',d:-30,p:19,h:1,k:['lim','Simpang selamat. Hujung kampung masih bergantung pada nasib.']},
 {i:'percaya',t:'Banyak projek kecil supaya semua nampak hasil.',d:-30,p:8,h:12,k:['samad','Semua dapat sikit. Air tu datang banyak.']}],
 fakta:['Pada 11 Dis, JKR diarah melebarkan parit dari Jalan Bakri sampai hujung Jalan Kebun dan menggantikan pembetung kotak di simpang dengan yang lebih besar.','Newswav, 11 Dis 2026','https://newswav.com/article/jkr-diarah-naik-taraf-parit-atasi-banjir-jalan-kebun-A2612_xsj7fS']},
{bulan:'November',bahas:1,w:'wartawan',kata:'Kita siaran langsung. Berapa peratus kerja yang betul-betul siap?',pilihan:[
 {i:'surat',t:'Tunjuk semua angka, termasuk yang gagal.',d:0,p:0,h:11,k:['dayang','Pertama kali aku dengar orang mengaku gagal di TV.']},
 {i:'hebah',t:'"Hampir siap semuanya!"',d:0,p:0,h:8,b:'janji',k:['normah','Bagus. Hujan nanti kita tengok.']},
 {i:'amaran',t:'"Soalan tu, tanya jabatan lain."',d:0,p:0,h:-13,k:['wartawan','Jabatan lain suruh saya tanya awak.']}]},
{ribut:84,bulan:'Disember',akhir:1}
];
