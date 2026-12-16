import image1 from '../assets/image.png'
import image2 from '../assets/image2.png'
import image3 from '../assets/image3.png'
import carre from '../assets/carre.avif'

const team = [
  {
    name: 'Logan',
    role: 'Chef du Projet',
    description: 'Lorem ipsum dolor sit amet. Ut corporis recusandae ex nulla sequi sed quos velit. Sit dolorem dolor ex cumque doloribus et dolorum perferendis et cupiditate blanditiis aut animi sunt et excepturi laboriosam sit nemo fugiat. Ut asperiores facilis qui nobis fuga ut sunt internos aut autem voluptas non similique rerum ab accusamus quisquam quo consequuntur dignissimos.',
    photo: image1,
  },
  {
    name: 'Alexia',
    role: 'Modélisation 3D',
    description: 'Lorem ipsum dolor sit amet. Ut corporis recusandae ex nulla sequi sed quos velit. Sit dolorem dolor ex cumque doloribus et dolorum perferendis et cupiditate blanditiis aut animi sunt et excepturi laboriosam sit nemo fugiat. Ut asperiores facilis qui nobis fuga ut sunt internos aut autem voluptas non similique rerum ab accusamus quisquam quo consequuntur dignissimos.',
    photo: image2,
  },
  {
    name: 'Arthur',
    role: 'Modélisateur 3D',
    description: 'Lorem ipsum dolor sit amet. Ut corporis recusandae ex nulla sequi sed quos velit. Sit dolorem dolor ex cumque doloribus et dolorum perferendis et cupiditate blanditiis aut animi sunt et excepturi laboriosam sit nemo fugiat. Ut asperiores facilis qui nobis fuga ut sunt internos aut autem voluptas non similique rerum ab accusamus quisquam quo consequuntur dignissimos.',
    photo: image3,
  },
  {
    name: 'Nolan',
    role: 'Modélisateur 3D',
    description: 'Lorem ipsum dolor sit amet. Ut corporis recusandae ex nulla sequi sed quos velit. Sit dolorem dolor ex cumque doloribus et dolorum perferendis et cupiditate blanditiis aut animi sunt et excepturi laboriosam sit nemo fugiat. Ut asperiores facilis qui nobis fuga ut sunt internos aut autem voluptas non similique rerum ab accusamus quisquam quo consequuntur dignissimos.',
    photo: image2,
  },
  {
    name: 'Alexandre',
    role: 'Developpeur',
    description: 'Lorem ipsum dolor sit amet. Ut corporis recusandae ex nulla sequi sed quos velit. Sit dolorem dolor ex cumque doloribus et dolorum perferendis et cupiditate blanditiis aut animi sunt et excepturi laboriosam sit nemo fugiat. Ut asperiores facilis qui nobis fuga ut sunt internos aut autem voluptas non similique rerum ab accusamus quisquam quo consequuntur dignissimos.',
    photo: image1,
  },
]

export default function TeamPresentation() {
  return (
    <section id="teampresentation">
      <h1>Présentation de l'équipe</h1>
      <div className="team-list">
        {team.map((member, index) => (
          <article
            className={`team-member ${index % 2 === 1 ? 'team-member--reverse' : ''}`}
            key={member.name}
          >
            <img
              className="team-member-photo"
              src={member.photo}
              alt={`Portrait de ${member.name}`}
            />
            <div className="team-member-description">
              <h2>{member.name}</h2>
              <h3>{member.role}</h3>
              <p>{member.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}