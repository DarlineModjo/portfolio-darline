import React from "react";
import { motion } from "framer-motion";

const phrases = ["Business Analyste", "BI Consultante", "Data Management"];

export default function Portfolio() {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % phrases.length);
    }, 2000); // change de texte toutes les 2 secondes
    return () => clearInterval(interval);
  }, []);

  // Dégradé animé pour le header
  const gradientStyle = {
    background: "linear-gradient(-45deg, #1E3A8A, #6366F1, #60A5FA, #93C5FD)",
    backgroundSize: "400% 400%",
    animation: "gradientShift 15s ease infinite",
  };

  return (
    <div className="min-h-screen text-gray-800 font-sans">
      <motion.header
        style={gradientStyle}
        className="text-white relative overflow-hidden"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white">
              <img src="/DM.png" alt="Darline MODJO" className="w-full h-full object-cover" />
            </div>
            <div>
              <motion.h1
                className="text-3xl md:text-4xl font-bold"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                Darline MODJO
              </motion.h1>
              <motion.p
                className="text-lg md:text-xl mt-1"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                {phrases[current]}
              </motion.p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://linkedin.com/in/darlinem"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 border border-white rounded-lg hover:bg-white hover:text-blue-700 transition duration-300"
              whileHover={{ scale: 1.05 }}
            >
              Contact
            </motion.a>
            <motion.a
              href="/Darline_MODJO_CV.pdf"
              download
              className="text-sm px-4 py-2 bg-white text-blue-700 rounded-lg shadow hover:bg-blue-700 hover:text-white transition duration-300"
              whileHover={{ scale: 1.05 }}
            >
              📄 Télécharger le CV
            </motion.a>
          </div>
        </div>
      </motion.header>

      <main className="max-w-5xl mx-auto px-6 py-12 space-y-16">
        {/* Présentation */}
        <motion.section
          className="bg-white shadow rounded-lg p-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl font-semibold mb-3">Présentation</h2>
          <p className="leading-relaxed">
            Ingénieure passionnée par le numérique et l’analyse de données, spécialisée en Business Intelligence et Data Management. J’ai travaillé sur l’automatisation des processus, la modélisation d’un Data Warehouse et la mise en place de solutions de reporting et de visualisation (SQL, Talend, Power BI). Je combine approche analytique, collaboration et volonté d’apprendre.
          </p>
        </motion.section>

        {/* Compétences */}
        <motion.section
          className="bg-white shadow rounded-lg p-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Compétences clés</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ul className="space-y-2">
              <li>Talend ETL</li>
              <li>Oracle Database</li>
              <li>Power BI</li>
              <li>SQL / HeidiSQL / Oracle SQLDeveloper</li>
              <li>Excel (VBA)</li>
            </ul>
            <ul className="space-y-2">
              <li>API (REST, JSON) / Postman</li>
              <li>JIRA / GitHub</li>
              <li>Notepad++ / Overleaf</li>
              <li>Modélisation Data Warehouse</li>
              <li>Test & Recette / Agile (Scrum) / Cycle V</li>
            </ul>
          </div>
        </motion.section>

        {/* Expériences */}
        <motion.section
          className="space-y-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Expériences</h2>

          <motion.article
            className="bg-white shadow rounded-lg p-6 hover:shadow-xl transition duration-300"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">Business Analyste – DSI-OAV</h3>
                <p className="text-sm text-gray-500">Groupe HENNER — Alternance (09/2022 à 08/2024)</p>
              </div>
              <div className="text-sm text-gray-500">24 mois</div>
            </div>
            <div className="mt-3 text-sm leading-relaxed">
              <p>Recueil et analyse des besoins, rédaction des spécifications, intégration d’API, tests fonctionnels et paramétrage CRM.</p>
            </div>
          </motion.article>

          <motion.article
            className="bg-white shadow rounded-lg p-6 hover:shadow-xl transition duration-300"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">BI Consultante – B.U Science de la Donnée</h3>
                <p className="text-sm text-gray-500">ITG-Store Consulting — Alternance (06/2019 à 03/2021)</p>
              </div>
              <div className="text-sm text-gray-500">24 mois</div>
            </div>
            <div className="mt-3 text-sm leading-relaxed">
              <p>Automatisation de l’analyse des prêts, modélisation Data Warehouse, migration Talend ETL vers Oracle, dashboards Power BI.</p>
            </div>
          </motion.article>
        </motion.section>

        <footer className="text-center text-sm text-gray-500 py-6">
          © {new Date().getFullYear()} Darline MODJO — Portfolio
        </footer>
      </main>

      <style>
        {`
          @keyframes gradientShift {
            0% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
            100% {background-position: 0% 50%;}
          }
        `}
      </style>
    </div>
  );
}