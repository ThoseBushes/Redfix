const path = window.location.pathname;

const valid = /\/((u|r)\/.+|$)/

if(path.match(valid) === null){
    let new_path = "/r" + path;
    let new_url = "http://www.reddit.com" + new_path;
    window.location.replace(new URL(new_url));
}
