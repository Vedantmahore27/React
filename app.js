const Element=React.createElement("h1",{id :"first",class:"vedant",style:{color:"red",backgroundColor:"yellow"}},"hello coder army")

//ReactDOM.render(Element,document.getElementById("root"));

//react 17 
//issue:- user experience kharab kar deta tha as javasc is single threded LANG TO YE,sare 
//malo ye sare element lege to kam karta raheg then if i click on any another button then also it will work on same process inREACT 17
//react 18
const Reactroot = ReactDOM.createRoot(document.getElementById("root"));
Reactroot.render(Element)

//cdn - CONTENT DELIVERY NETWORK

const element2= React.createElement("h1",{},"i am vedant");


Reactroot.render(element2)

//pata chala jab bhi app render lagaoge html element pr to wo sara content inside of that element delete kar dega chamka

//if you want both ele.
// soln => div->h1 h2

const div1= React.createElement("div",{},[Element,element2])

Reactroot.render(div1);


//now upper wali kahani thodi jumbble hai to, we will simply use JSX means ye kya kerega he will allow us to write code like HTML