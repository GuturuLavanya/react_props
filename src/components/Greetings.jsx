import Profile from './StudentProfile'
function Greeting(data){
    // console.log(props.name)
    return(
        <div>
        <Profile name={data.name}/>
        <Profile name={data.role}/>
        <Profile name={data.salary}/>
        <p>25th christmas holiday</p>
        </div>
    )
}
export default Greeting