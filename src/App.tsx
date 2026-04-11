import { useEffect, useState } from "react";
import UserExplorer from "./UserExplorer";

function App() {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
                .then((response) => response.json())
                .then((json) => setPosts(json));
    }, []); // runs once after component in rendered
    return (
        <div>
            <h2>Posts</h2>
            {posts.map((item) => (<p key={item.id}>{item.title}</p>))}
            <UserExplorer />
        </div>
    );
    7
}
export default App;