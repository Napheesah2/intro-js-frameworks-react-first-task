import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">My Team Profiles</h1>
      <div className="card-list">
        <ProfileCard
          name="Nafisat Ameh"
          image="./src/assets/catking.jpg"
          description="Frontend developer with a passion for clean design."
        />
        <ProfileCard
          name="Maryam Suleiman"
          image="./src/assets/cat1.jpg"
          description="Backend developer who loves working with databases."
        />
        <ProfileCard
          name="Halima Ahmad Suleiman"
          image="./src/assets/cat2.webp"
          description="Full-stack developer interested in AI and cloud computing."
        />
      </div>
    </div>
  );
}


/*function App(){
  const Profiles=
  [
    { name: 'Nafisat Ameh', 
      image: './assets/catking.jpg',
      description: ' a fun loving, serious minded coder'
    },
    { name: 'Maryam Ahmad Suleiman', 
      image: './assets/cat1.jpg',
      description: ' a fun loving, serious minded coder'
    },
    { name: 'Halima Ahmad Suleiman', 
      image: './assets/cat2.webp',
      description: ' a fun loving, serious minded coder'
    }
  ];
  
  return (
    <div className="app">
      <h1 className="app-title">Meet Our Team</h1>
      <div className="profile-container">
        {Profiles.map((profile, index) => (
          <ProfileCard
            key={index}
            name={profile.name}
            image={profile.image}
            description={profile.description}
          />
        ))}
      </div>
    </div>
  );
}*/
 
 

 
 /* const items= [
    { name: 'Nafisat', description:' female'},
    { name: 'Daniel', description:' male'},
    { name: 'Nafisat', description:' female'}

  ]
  return(
    <>
    <Cards data={items[0]}/>
    <Cards data={items[1]}/>
    <Cards data={items[2]}/>
    </>
    
  );
}*/
export default App;