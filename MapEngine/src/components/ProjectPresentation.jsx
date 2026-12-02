import carre from '../assets/carre.avif'
export default function ProjectPresentation(){
    return(
    <div style={{ width: '100%', height: '500px', position: 'relative' }}>
    <section id="presentation">
        <h1>Presentation du Projet</h1>
        <p>Map Engine est une agence spécialisée dans la création d’assets 3D prêts à l’emploi et de maps personnalisées pour les créateurs de jeux vidéo et d’applications 3D.
Nous accompagnons les studios et les indépendants en proposant des solutions rapides, flexibles et adaptées à chaque projet.</p>
        <img src={carre} alt="Illustration du projet Map Engine"></img>
        </section>
        </div>
    )
}