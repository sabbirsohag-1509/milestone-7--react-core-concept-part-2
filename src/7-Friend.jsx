
export default function Friend({friend}){
    console.log(friend)
    return( 
        <div className="subCard"> 
            <h3>Name: {friend.name}</h3>
            <h3>E-Mail: {friend.email}</h3>
            <h3>Phone: {friend.phone}</h3>
            <h3>Address: {friend.address.city}</h3>
            <h3>Street: {friend.address.street}</h3>
        </div>
    )
}