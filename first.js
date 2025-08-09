// Create element through js

// const header1=document.createElement("h1")
// header1.innerHTML="Hii , I am Vedant"
// header1.style.color="red"
// header1.style.backgroundColor="yellow"
// header1.style.fontSize="30px";
// const root=document.getElementById('root')
// root.appendChild(header1);

// const header2=document.createElement("h2")
// header2.innerHTML="Hii , I am Vedant"
// header2.style.color="green"
// header2.style.backgroundColor="red"
// header2.style.fontSize="30px";


// root.appendChild(header2);

//bar bar code likhna padega agar apho similar element pe kam karna hai to
const react={
    createElement : function(tag,property,children){

        const element=document.createElement(tag)
        if(typeof children === 'object'){
         for(let val of children){
            element.append(val);
         }
        }
        else
             element.innerText=children;
        for(let key in property){
           element.style[key]=property[key];
        }
        
       
        return element;
    }
}
const reactdom={
 render:function (id,element){
  id.appendChild(element)
}
}

const h=react.createElement('h1',{fontSize:"30px" ,backgroundColor:"red",color:"green"
},"hii jagi bhai")

reactdom.render(root,h)

//REACT AND REACTDOM BOTH ARE OBJECT IN REAL IT IS A OBJECT
//unordered list
//html
//css
//js
const li1=react.createElement('li',{},"HTML")
const li2=react.createElement('li',{},"CSS")
const li3=react.createElement('li',{},"JS")
const ul=react.createElement('ul',{fontSize:"30px" ,backgroundColor:"red",color:"green"
},[li1,li2,li3])
reactdom.render(root,ul)
