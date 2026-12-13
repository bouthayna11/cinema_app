export default function About() {
  return (
    <section className="page narrow">
      <h1>À propos de CineBox.</h1>
      <p>
        CineBox. est une application React réalisée dans le cadre du module M204 (Développer en FrontEnd).
        Elle permet de gérer un catalogue de films, de les noter et de les garder en favoris.
      </p>

      <h2>Manuel d'utilisation</h2>
      <ol className="manual">
        <li><strong>Créez un compte</strong> depuis « Créer un compte », puis connectez-vous. Si vous avez oublié votre mot de passe, utilisez « Mot de passe oublié ».</li>
        <li><strong>Parcourez les films</strong> dans la page « Films ». Filtrez par genre, recherchez par titre ou affichez seulement vos favoris.</li>
        <li><strong>Ouvrez un film</strong> pour lire sa description et laisser un avis : une note de 1 à 5 étoiles et un commentaire. Vous pouvez modifier ou supprimer vos propres avis.</li>
        <li><strong>Ajoutez vos films</strong> dans « Gérer les films » : ajout, modification et suppression.</li>
        <li><strong>Organisez les genres</strong> dans « Genres » : créez, renommez ou supprimez des genres.</li>
        <li><strong>Marquez vos favoris</strong> avec le cœur présent sur chaque affiche.</li>
      </ol>

      <h2>Technologies</h2>
      <ul>
        <li>React 18 et Vite</li>
        <li>React Router (HashRouter pour GitHub Pages)</li>
        <li>Redux Toolkit pour l'état global</li>
        <li>localStorage pour conserver les données dans le navigateur</li>
      </ul>
    </section>
  )
}
