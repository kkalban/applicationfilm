import React from 'react';
import { useParams, Link } from 'react-router-dom';

const MovieDetail = () => {
  const { id } = useParams();

  const movies = {
    1: {
      id: 1,
      title: "Inception",
      year: 2010,
      rating: 8.8,
      poster: "https://via.placeholder.com/400x600/34495e/ffffff?text=Inception",
      description: "Dom Cobb est un voleur expérimenté, le meilleur dans l'art dangereux de l'extraction : sa spécialité est de s'approprier les secrets les plus précieux d'un individu, enfouis au plus profond de son subconscient, pendant que son esprit est soumis à l'état de rêve. Cette capacité rare a fait de Cobb un homme très convoité dans le monde de l'espionnage industriel, mais elle a également fait de lui un fugitif international et lui a coûté tout ce qu'il a jamais aimé. Cobb se voit offrir une chance de retrouver sa vie d'avant. Une dernière mission pourrait lui rendre sa vie, mais seulement s'il accomplit l'impossible : l'inception.",
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    2: {
      id: 2,
      title: "The Dark Knight",
      year: 2008,
      rating: 9.0,
      poster: "https://via.placeholder.com/400x600/2c3e50/ffffff?text=The+Dark+Knight",
      description: "Batman est plus que jamais déterminé à éradiquer le crime organisé qui sème la terreur en ville. Avec l'appui du lieutenant de police Jim Gordon et du procureur de district Harvey Dent, Batman entreprend de démanteler les dernières organisations criminelles qui infestent les rues. Cette association s'avère très efficace mais elle sera bientôt bouleversée par le chaos déclenché par un criminel extraordinaire que les citoyens de Gotham connaissent sous le nom de Joker.",
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    3: {
      id: 3,
      title: "Interstellar",
      year: 2014,
      rating: 8.6,
      poster: "https://via.placeholder.com/400x600/16a085/ffffff?text=Interstellar",
      description: "Le film raconte les aventures d'un groupe d'explorateurs qui utilisent une faille récemment découverte dans l'espace-temps afin de repousser les limites humaines et partir à la conquête des distances astronomiques dans un voyage interstellaire. Alors que la Terre se meurt, un groupe d'explorateurs utilise un vaisseau interstellaire pour franchir un trou de ver permettant de parcourir des distances jusque-là infranchissables et tenter de trouver un nouveau foyer pour l'humanité.",
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    4: {
      id: 4,
      title: "The Matrix",
      year: 1999,
      rating: 8.7,
      poster: "https://via.placeholder.com/400x600/e74c3c/ffffff?text=The+Matrix",
      description: "Programmeur anonyme dans un service administratif le jour, Thomas Anderson devient Neo la nuit venue. Sous ce pseudonyme, il est l'un des pirates les plus recherchés du cyber-espace. À cheval entre deux mondes, Neo est assailli par d'étranges songes et des messages cryptés provenant d'un certain Morpheus. Celui-ci l'exhorte à aller au-delà des apparences et à trouver la réponse à la question qui hante constamment ses pensées : qu'est-ce que la Matrice ?",
      trailer: "https://www.youtube.com/embed/vKQi3bBA1y8"
    },
    5: {
      id: 5,
      title: "Pulp Fiction",
      year: 1994,
      rating: 8.9,
      poster: "https://via.placeholder.com/400x600/8e44ad/ffffff?text=Pulp+Fiction",
      description: "L'odyssée sanglante et burlesque de petits malfrats dans la jungle de Hollywood à travers trois histoires qui s'entremêlent. Dans un restaurant, un couple de jeunes braqueurs, Pumpkin et Yolanda, discutent des risques de leur métier. À quelques tables de là, le gangster Marsellus Wallace, qui a engagé deux tueurs de choc, Jules Winnfield et Vincent Vega, leur demande de récupérer une mallette.",
      trailer: "https://www.youtube.com/embed/s7EdQ4FqbhY"
    },
    6: {
      id: 6,
      title: "The Shawshank Redemption",
      year: 1994,
      rating: 9.3,
      poster: "https://via.placeholder.com/400x600/27ae60/ffffff?text=Shawshank",
      description: "Un bancier, condamné à la prison à vie pour le meurtre de sa femme et de son amant, tente de s'adapter à sa nouvelle vie et d'aider ses codétenus. En 1947, Andy Dufresne, un jeune banquier, est condamné à la prison à vie pour le meurtre de sa femme et de son amant. Malgré les preuves accablantes, il clame son innocence. À la prison de Shawshank, il se lie d'amitié avec Ellis Redding, un détenu chargé de se procurer des objets de l'extérieur.",
      trailer: "https://www.youtube.com/embed/6hB3S9bIaco"
    }
  };

  const movie = movies[id];

  if (!movie) {
    return (
      <div className="movie-detail-container">
        <Link to="/" className="back-button">← Retour à l'accueil</Link>
        <h2>Film non trouvé</h2>
      </div>
    );
  }

  const getEmbedUrl = (url) => {
    const videoId = url.split('v=')[1];
    return `https://www.youtube.com/embed/${videoId}`;
  };

  return (
    <div className="movie-detail-container">
      <Link to="/" className="back-button">
        ← Retour à l'accueil
      </Link>
      
      <div className="movie-detail-content">
        <img 
          src={movie.poster} 
          alt={movie.title}
          className="movie-detail-poster"
        />
        
        <div className="movie-detail-info">
          <div>
            <h1 className="movie-detail-title">{movie.title}</h1>
            <div className="movie-meta">
              <span className="movie-detail-year">{movie.year}</span>
              <span className="movie-detail-rating">⭐ {movie.rating}/10</span>
            </div>
          </div>
          
          <div className="movie-description">
            <p>{movie.description}</p>
          </div>
          
          <div className="trailer-section">
            <h3 className="trailer-title">Bande-annonce</h3>
            <div className="trailer-container">
              <iframe 
                src={getEmbedUrl(movie.trailer)}
                title={`Bande-annonce de ${movie.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;