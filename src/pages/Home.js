import React from 'react';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const movies = [
    {
      id: 1,
      title: "Inception",
      year: 2010,
      rating: 8.8,
      poster: "https://via.placeholder.com/300x450/34495e/ffffff?text=Inception",
      description: "Dom Cobb est un voleur expérimenté, le meilleur dans l'art dangereux de l'extraction : sa spécialité est de s'approprier les secrets les plus précieux d'un individu, enfouis au plus profond de son subconscient, pendant que son esprit est soumis à l'état de rêve.",
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      id: 2,
      title: "The Dark Knight",
      year: 2008,
      rating: 9.0,
      poster: "https://via.placeholder.com/300x450/2c3e50/ffffff?text=The+Dark+Knight",
      description: "Batman est plus que jamais déterminé à éradiquer le crime organisé qui sème la terreur en ville. Avec l'appui du lieutenant de police Jim Gordon et du procureur de district Harvey Dent, Batman entreprend de démanteler les dernières organisations criminelles qui infestent les rues.",
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
      id: 3,
      title: "Interstellar",
      year: 2014,
      rating: 8.6,
      poster: "https://via.placeholder.com/300x450/16a085/ffffff?text=Interstellar",
      description: "Le film raconte les aventures d'un groupe d'explorateurs qui utilisent une faille récemment découverte dans l'espace-temps afin de repousser les limites humaines et partir à la conquête des distances astronomiques dans un voyage interstellaire.",
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
      id: 4,
      title: "The Matrix",
      year: 1999,
      rating: 8.7,
      poster: "https://via.placeholder.com/300x450/e74c3c/ffffff?text=The+Matrix",
      description: "Programmeur anonyme dans un service administratif le jour, Thomas Anderson devient Neo la nuit venue. Sous ce pseudonyme, il est l'un des pirates les plus recherchés du cyber-espace.",
      trailer: "https://www.youtube.com/embed/vKQi3bBA1y8"
    },
    {
      id: 5,
      title: "Pulp Fiction",
      year: 1994,
      rating: 8.9,
      poster: "https://via.placeholder.com/300x450/8e44ad/ffffff?text=Pulp+Fiction",
      description: "L'odyssée sanglante et burlesque de petits malfrats dans la jungle de Hollywood à travers trois histoires qui s'entremêlent.",
      trailer: "https://www.youtube.com/embed/s7EdQ4FqbhY"
    },
    {
      id: 6,
      title: "The Shawshank Redemption",
      year: 1994,
      rating: 9.3,
      poster: "https://via.placeholder.com/300x450/27ae60/ffffff?text=Shawshank",
      description: "Un banquier, condamné à la prison à vie pour le meurtre de sa femme et de son amant, tente de s'adapter à sa nouvelle vie et d'aider ses codétenus.",
      trailer: "https://www.youtube.com/embed/6hB3S9bIaco"
    }
  ];

  return (
    <div className="home-container">
      <h1 className="page-title">Découvrez nos Films</h1>
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;