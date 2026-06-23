console.log("Archivo JS Cargado");
let urlApi = "https://jsonplaceholder.typicode.com/users";
const panel = document.getElementById("panelMuestra");

class usuarios
    {
    constructor ()   
        {
        this.informacion = [];
        }
    cargarDatos(url) 
        {
        fetch(url)
        .then(Response => Response.json())
        .then(data => {this.informacion = data;});
        }

    listarUsuarios()
        {
        console.log("Listado de usuarios solicitado");
        panel.innerHTML = "";
        for (let i = 0; i < this.informacion.length; i++)
            {
            panel.innerHTML += `${i+1} ${this.informacion[i].name} <br>`;
            } 
        }

    buscarID(nombre)
        {
        let aux = false;
        let index;
        
        for (let i = 0; i < this.informacion.length; i++)
            {
            if (nombre == this.informacion[i].name)
                {
                index = i;
                aux = true;
                break;
                } 
            else
                {
                aux = false;   
                }        
            };
        return [aux,index];
        };
    
    busquedaUsuario()
        {
        console.log("Busqueda de usuario solicitada");
        let nombre = prompt("Ingrese Nombre a Buscar");
        let aux = this.buscarID(nombre);
        panel.innerHTML = ` Mostrando Informacion de <b>${nombre}</b> <br> `;  
        
        if (aux[0])
            {
            panel.innerHTML += `<pre> Nombre de usuario: <b>${this.informacion[aux[1]].username}</b>
            correo: <b>${this.informacion[aux[1]].email}</b> </pre>`;        
            }
        else 
            {
            panel.innerHTML = `Usuario <b> ${nombre} </b> no encontrado`;  
            };
        }

    busquedaDireccion()
        {
        console.log("Busqueda de direccion solicitada");
        let nombre = prompt("Ingrese Nombre a Buscar");
        let aux = this.buscarID(nombre);
        panel.innerHTML = ` Mostrando Informacion de <b>${nombre}</b> <br> `;   

        if (aux[0])
            {
            panel.innerHTML += `<pre>
                Direccion: <b>${this.informacion[aux[1]].address.street}</b> 
                Apartamento: <b>${this.informacion[aux[1]].address.suite}</b> 
                Ciudad: <b>${this.informacion[aux[1]].address.city}</b> 
                Codigo Postal: <b>${this.informacion[aux[1]].zipcode}</b>
                Coordenadas: Latitud: <b>${this.informacion[aux[1]].address.geo.lat}</b> - Longitud <b>${this.informacion[aux[1]].address.geo.lng}</b>
                </pre>`;       
            }
        else 
            {
            panel.innerHTML = `Usuario <b> ${nombre} </b> no encontrado`;   
            };
        }

    busquedaAvanzada()
        {
        console.log("Busqueda Avanzada solicitada");
        let nombre = prompt("Ingrese Nombre a Buscar");
        let aux = this.buscarID(nombre);
        panel.innerHTML = ` Mostrando Informacion de <b>${nombre}</b> <br> `; 

        if (aux[0])
            {
            panel.innerHTML += `<pre>
                Telefono: <b>${this.informacion[aux[1]].phone}</b> 
                Sitio Web: <b>${this.informacion[aux[1]].website}</b> 
                    Compañia: <b>${this.informacion[aux[1]].company.name}</b> 
                    Frase: <b>${this.informacion[aux[1]].company.catchPhrase}</b> 
                    Rubro: <b>${this.informacion[aux[1]].company.bs}</b>
                </pre>`      
            }
        else 
            {
            panel.innerHTML = `Usuario <b> ${nombre} </b> no encontrado`;  
            };
        }
    
    listadoCompañias()
        {
        console.log("Listado de compañias solicitado");
        panel.innerHTML = ""; 
        this.informacion.map(recorrido =>
                    {
                    panel.innerHTML += `Compañia: <b>${recorrido.company.name}</b> Slogan: <b>${recorrido.company.catchPhrase}</b> <br><br> `
                    }
                        );
        }
    
    ordenacion(data)
        {
        console.log("Orden alfabetico solicitado");
        panel.innerHTML =""; 
        let listadoNombres = [];
        for (let i = 0; i < this.informacion.length; i++)
            {
            listadoNombres.push(this.informacion[i].name);      
            } 
        listadoNombres = listadoNombres.sort();
        listadoNombres.forEach( listadoNombres => 
            {
            panel.innerHTML += ` ${listadoNombres} <br>`;
            });
        }
    }

const baseDatos = new usuarios(); //crear, carga y avisa en segundo plano
baseDatos.cargarDatos(urlApi);
setTimeout(() =>
    {
    console.log("Base de datos Cargada ");
    console.log(baseDatos);
    }, 1000);

const botonListarUsuarios = document.getElementById("listarUsuarios");
botonListarUsuarios.addEventListener("click",()=> baseDatos.listarUsuarios());

const botonBuscarUsuario = document.getElementById("buscarUsuario");
botonBuscarUsuario.addEventListener("click", () => baseDatos.busquedaUsuario());

const botonBuscarDireccion = document.getElementById("buscarDireccion");
botonBuscarDireccion.addEventListener("click", () => baseDatos.busquedaDireccion());

const botonBuscarAvanzado = document.getElementById("buscarAvanzado");
botonBuscarAvanzado.addEventListener("click", ()=> baseDatos.busquedaAvanzada());

const botonListarCompanias = document.getElementById("listarCompanias");
botonListarCompanias.addEventListener("click", () => baseDatos.listadoCompañias());

const botonListarOrdenado = document.getElementById("listarOrdenado");
botonListarOrdenado.addEventListener("click", ()=> baseDatos.ordenacion()); //caso borde el Mrs. ver como eliminar


