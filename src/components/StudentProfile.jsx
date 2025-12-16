

function Profile(data){
    return(
        <div>
        <h1>{data.name}</h1>
        <p>{data.role}</p>
            <p>{data.salary}</p>
            </div>
    )
}
export default Profile