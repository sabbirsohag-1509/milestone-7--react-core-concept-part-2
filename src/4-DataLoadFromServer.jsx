/** সার্ভার থেকে ডাটা লোড যেভাবে করতে পারি ।
 * 
 * 1. API call - url('https://jsonplaceholder.typicode.com/users')
 * 
 */

/*** 
  
// 1.
fetch("https://jsonplaceholder.typicode.com/users")
.then(res => res.json())
.then(data => console.log(data))

// 2.
const loadData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = res.json();
    return data;
}

*/