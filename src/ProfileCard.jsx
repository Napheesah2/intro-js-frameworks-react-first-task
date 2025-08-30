function ProfileCard ({ name, image, description }) {
    return(
    <div>
        <h2> {name}</h2>
        <img src={image } alt={name} width={200}/>
        <p> {description} </p>
    </div>
    );
}
  export default ProfileCard;