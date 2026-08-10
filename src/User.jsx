

function User(prop){
    console.log(prop)
    return(
        <>
        <h1>User age: {prop.age} </h1>
          <h4>name:{prop.data.name}</h4>  
            <h4>lastname:{prop.data.lastName} </h4>
        
        </>
    )
}
export default User;