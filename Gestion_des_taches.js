#Créer les routes suivantes :
const express = require('express');
const app = express();

app.use(express.json()); // pour lire le JSON envoyé

let taches = [];
let idCounter = 1;

# 1 	Route pour ajouter une tache:
app.post('/taches', (req, res) => {
  const { nom, description, statut } = req.body;

  const nouvelleTache = {
    id: idCounter++,
    nom,
    description,
    statut
  };

  taches.push(nouvelleTache);
  res.json(nouvelleTache);
});


# 2-Route pour lister les taches
app.get('/taches', (req, res) => {
  res.json(taches);
});

# 3- Routes pour supprimer une tache
app.delete('/taches/:id', (req, res) => {
  const id = parseInt(req.params.id);

  taches = taches.filter(t => t.id !== id);

  res.send('Tâche supprimée');
});


4 - Route pour modifier une tache
app.put('/taches/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nom, description, statut } = req.body;

  const tache = taches.find(t => t.id === id);

  if (!tache) {
    return res.status(404).send('Tâche introuvable');
  }

  tache.nom = nom;
  tache.description = description;
  tache.statut = statut;

  res.json(tache);
});


app.listen(3000, () => {
  console.log('Serveur lancé sur http://localhost:3000');
});


