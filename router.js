const routes = {};

function route(path, view){
routes[path] = view;
}

function navigate(path){
history.pushState({}, "", path);
render();
}

window.onpopstate = render;

function render(){
const path = location.pathname || "/";
const view = routes[path] || routes["/"];
document.getElementById("app").innerHTML = view();
}
