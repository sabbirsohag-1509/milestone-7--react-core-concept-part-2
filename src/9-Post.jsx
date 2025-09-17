
export default function Post({post}){

    console.log(post)
    return(
        <div className="subCard"> 
            <h2>Id: {post.id}</h2>
            <h2>Title: {post.title}</h2>
            <p>Description: {post.body}</p>
        </div>
    )
}