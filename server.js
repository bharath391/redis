import client from "./redis.js";

async function set(key,value){
    await client.set(key,value);
}


async function get(key){
    const res = await client.get(key);
    console.log(res);
}


set("user:3","charan");
get("user:4");