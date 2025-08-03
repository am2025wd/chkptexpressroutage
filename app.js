const express = require("express");
const app = express();
const port = 3000;

// Configuration du moteur de template
app.set("view engine", "ejs");

// Middleware pour les fichiers statiques
app.use(express.static("public"));

// Middleware de vérification des heures ouvrables
const checkWorkingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi
  const hour = now.getHours();

  // Vérification: Lundi(1) à Vendredi(5) entre 9h et 17h
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.status(403).render("error", {
      message:
        "Le site est accessible uniquement pendant les heures ouvrables (lundi-vendredi, 9h-17h).",
    });
  }
};

// Application du middleware à toutes les routes
app.use(checkWorkingHours);

// Routes
app.get("/", (req, res) => {
  res.render("home", {
    title: "Accueil",
    content:
      "Bienvenue sur notre site ! Découvrez nos services et contactez-nous pour plus d'informations.",
  });
});

app.get("/services", (req, res) => {
  res.render("services", {
    title: "Nos Services",
    services: [
      {
        name: "Développement Web",
        description: "Création de sites web modernes et responsives",
      },
      {
        name: "Conception UI/UX",
        description: "Design dinterfaces utilisateur intuitives",
      },
      {
        name: "Consultation Technique",
        description: "Expertise pour vos projets numériques",
      },
    ],
  });
});

app.get("/contact", (req, res) => {
  res.render("contact", {
    title: "Contactez-nous",
    contactInfo: {
      email: "contact@example.com",
      phone: "+33 1 23 45 67 89",
      address: "123 Avenue des Champs-Élysées, 75008 Paris",
    },
  });
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).render("error", {
    message: "Page non trouvée",
  });
});

app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});
