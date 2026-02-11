import WaveImage from "../assets/images/wave.jpg";

const Home = () => {
  return (
    <>
      <section id="home" className="relative bg-cover bg-center pt-24"
        style={{ backgroundImage: `url(${WaveImage})`, minHeight: "100vh" }}>
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-white text-center px-6 max-w-4xl mx-auto flex flex-col justify-center min-h-screen">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Tingkatkan Kinerja Bisnis Anda dengan{" "}
            <span className="text-blue-500">Strategi Komunikasi Terpadu</span>
          </h1>

          <p className="text-gray-200 text-lg leading-relaxed mb-8">
            Kami membantu perusahaan membangun sistem komunikasi yang terarah
            dan terukur. Setiap interaksi dirancang untuk menghasilkan peluang,
            meningkatkan konversi, dan mendorong pertumbuhan yang konsisten.
          </p>
        </div>

        <div className="relative z-20 -mt-16">
          <div className="mx-6 md:mx-20 bg-white rounded-[60px] shadow-2xl py-16">
            <div className="max-w-4xl mx-auto px-6">

              <h2 className="text-3xl md:text-5xl font-bold mb-10 text-center leading-tight">
                Target Bisnis Tercapai Lebih Mudah dengan{" "}
                <span className="text-blue-500">Dukungan yang Tepat</span>
              </h2>

              <p className="text-gray-700 text-lg leading-relaxed mb-6 text-justify">
                Mencapai target penjualan dan layanan pelanggan bukan hanya soal kerja keras,
                tetapi membutuhkan strategi yang terarah, sistem yang efisien, dan tim yang fokus
                pada hasil.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mb-6 text-justify">
                Dengan layanan telemarketing yang terstruktur, kami membantu mengubah setiap
                interaksi menjadi peluang nyata. Pendekatan kami dirancang untuk meningkatkan
                konversi, memperkuat hubungan pelanggan, serta menjaga pertumbuhan bisnis
                Anda tetap stabil.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mb-6 text-justify">
                Biarkan kami menangani outreach, komunikasi, dan pengelolaan prospek — sehingga
                Anda dapat fokus pada strategi besar dan pengembangan bisnis jangka panjang.
              </p>

            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative bg-slate-900 pt-48 pb-28 px-6 -mt-32 z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white text-center">
              Tentang <span className="text-blue-500">Kami</span>
            </h2>

            <p className="text-gray-200 text-lg leading-relaxed mb-6 text-justify">
              Kami adalah tim profesional yang berpengalaman dalam komunikasi bisnis
              dan telemarketing strategis. Fokus utama kami adalah membantu perusahaan
              meningkatkan performa penjualan dan kualitas layanan pelanggan melalui
              strategi yang terukur dan terintegrasi.
            </p>

            <p className="text-gray-200 text-lg leading-relaxed mb-6 text-justify">
              Dengan sistem kerja terstruktur, pelaporan transparan, serta orientasi pada hasil,
              kami berkomitmen menjadi mitra jangka panjang dalam perjalanan pertumbuhan bisnis Anda.
            </p>

            <p className="text-gray-200 text-lg leading-relaxed mb-6 text-justify">
              Pendekatan kami bersifat personal dan fleksibel, menyesuaikan strategi dengan kebutuhan
              unik setiap perusahaan. Setiap langkah dirancang untuk memastikan interaksi dengan pelanggan
              memberikan dampak maksimal, meningkatkan loyalitas, serta kepuasan pelanggan.
            </p>

            <p className="text-gray-200 text-lg leading-relaxed text-justify">
              Bersama kami, perusahaan Anda tidak hanya mendapatkan dukungan operasional,
              tetapi juga mitra strategis yang peduli pada pertumbuhan berkelanjutan dan
              kesuksesan jangka panjang.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl border border-white/20">
            <h3 className="text-2xl font-semibold mb-6 text-blue-500">
              Kenapa Memilih Kami?
            </h3>

            <ul className="space-y-4 text-gray-200">
              <li>✔ Tim profesional & berpengalaman</li>
              <li>✔ Strategi berbasis data & hasil</li>
              <li>✔ Sistem kerja terstruktur</li>
              <li>✔ Fokus pada peningkatan konversi</li>
              <li>✔ Komitmen jangka panjang</li>
            </ul>
          </div>

        </div>
      </section>

      <section id="services" className="bg-gray-50 py-32 overflow-hidden">
        <div className="container mx-auto px-6">

            <h2 className="text-center text-3xl md:text-5xl font-bold mb-6">
            Layanan 
            </h2>

            <p className="text-center text-gray-500 max-w-3xl mx-auto mb-16">
            Solusi lengkap untuk mendukung pertumbuhan bisnis Anda secara digital dan strategis.
            </p>

            <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 scroll-smooth">
            {[{
                icon: "🌐",
                title: "Pengembangan Website",
                desc: "Membuat website profesional dan responsif yang menampilkan brand Anda dengan optimal. Fokus pada pengalaman pengguna, performa, dan SEO."
            },
            {
                icon: "📱",
                title: "Manajemen Media Sosial",
                desc: "Mengelola konten dan strategi branding di media sosial untuk meningkatkan awareness, engagement, dan lead generation."
            },
            {
                icon: "📈",
                title: "Digital Marketing",
                desc: "Optimasi trafik dan konversi melalui strategi iklan berbayar, email marketing, dan kampanye konten yang terukur."
            },
            {
                icon: "🎨",
                title: "Branding & Design",
                desc: "Membangun identitas visual yang konsisten dan menarik, mulai dari logo, brand guideline, hingga materi promosi digital."
            },
            {
                icon: "☎️",
                title: "Telemarketing Strategis",
                desc: "Pendekatan telemarketing yang terstruktur untuk prospek berkualitas, follow-up profesional, dan peningkatan konversi penjualan."
            },
            {
                icon: "💼",
                title: "Konsultasi Bisnis",
                desc: "Memberikan analisis dan strategi digital yang dapat diterapkan untuk meningkatkan performa bisnis secara keseluruhan."
            }].map((item, index) => (
                <div
                key={index}
                className="bg-white w-64 sm:w-64 md:w-64 aspect-square rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center shrink-0 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
                >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold mb-3 text-lg text-center">{item.title}</h3>
                <p className="text-gray-600 text-sm text-center">{item.desc}</p>
                </div>
            ))}
            </div>
        </div>
        </section>


      <section id="services" className="relative bg-slate-900 pt-48 pb-28 px-6 z-10">
        <div className="mx-6 md:mx-20 bg-white rounded-[60px] shadow-2xl py-16">
          <div className="max-w-4xl mx-auto px-6 text-gray-800">

            <h2 className="text-3xl md:text-5xl font-bold mb-10 text-center leading-tight">
              Proses & Tips Meningkatkan Bisnis Anda
            </h2>

            <p className="text-lg leading-relaxed mb-8 text-justify">
              Untuk mencapai target bisnis secara konsisten, penting untuk mengikuti proses yang terstruktur
              dan memanfaatkan strategi yang tepat. Berikut beberapa tips yang dapat membantu perusahaan Anda
              berkembang lebih cepat dan efektif:
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 hover:-translate-y-1 hover:shadow-lg transition">
                <h3 className="font-semibold mb-3 text-xl">1. Analisis Target Pasar</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Pahami kebutuhan dan karakteristik pelanggan Anda agar setiap strategi komunikasi tepat sasaran.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 hover:-translate-y-1 hover:shadow-lg transition">
                <h3 className="font-semibold mb-3 text-xl">2. Bangun Sistem Komunikasi Terstruktur</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Gunakan pendekatan yang konsisten untuk semua interaksi dengan prospek dan pelanggan, sehingga efisiensi meningkat.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 hover:-translate-y-1 hover:shadow-lg transition">
                <h3 className="font-semibold mb-3 text-xl">3. Gunakan Pendekatan Data-Driven</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Evaluasi hasil secara berkala dan sesuaikan strategi berdasarkan data untuk meningkatkan konversi.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 hover:-translate-y-1 hover:shadow-lg transition">
                <h3 className="font-semibold mb-3 text-xl">4. Fokus pada Hubungan Pelanggan</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Bangun kepercayaan dan loyalitas dengan komunikasi yang personal, cepat, dan profesional.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section id="contact" className="bg-gray-50 py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div className="bg-white-800 rounded-3xl shadow-2xl p-10 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Punya Ide Besar? <br />
              <span className="text-black-500">Mari Wujudkan Bersama.</span>
            </h2>

            <p className="text-black-300 text-lg leading-relaxed">
              Tim kami siap membantu mengembangkan website, branding, maupun solusi digital
              yang sesuai dengan kebutuhan bisnis Anda. Ceritakan proyek Anda, dan kami akan
              membantu merancang strategi terbaik untuk mewujudkannya.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-500 text-white rounded-full flex items-center justify-center">
                  📧
                </div>
                <span>CallBridge@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-500 text-white rounded-full flex items-center justify-center">
                  📍
                </div>
                <span>Indonesia</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-600 text-gray-100 rounded-3xl shadow-2xl p-10">
            <h3 className="text-2xl font-bold mb-6 text-white">Kirim Pesan Anda</h3>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-slate-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="email@anda.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Pesan</label>
                <textarea
                  rows="4"
                  placeholder="Ceritakan kebutuhan proyek Anda..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-slate-500 hover:bg-slate-900 text-white font-semibold py-3 rounded-xl transition duration-300 transform hover:scale-105">
                Kirim
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
