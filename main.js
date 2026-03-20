class Tabla{

    constructor(){
        this.indicador_total = document.getElementById('total');
        this.iniciamos_tabla_dinamica();
    }

    iniciamos_tabla_dinamica(){

        // Para no perder el contexto de this(referencia a la instancia) hacemos el bind
        this.peticionDatos = this.peticionDatos.bind(this);
        this.returnDatos = this.returnDatos.bind(this);

        const refTabla = {
            contenedorTabla:document.getElementById('contenedorTabla'),
            contenidoTabla:document.getElementById('datosTabla'),
            callbackData:this.returnDatos,//Se nos regresa la data que nos mando el servidor
            callServer:this.peticionDatos//Definimos nuestro fetch,axios,etc. para obtener los datos, esta petición es la que tomara la tabla para ir solicitando nuevas peticiones
        }

        this.filtros = {
            mail:{
                ref:document.getElementById('sortMail'),
                value:false
            }
            //Podrian añadirse más ordenamientos o filtros
        }

        this.filtros.mail.ref.onclick = ()=>{
            this.filtros.mail.value = !this.filtros.mail.value;
            this.table.call_data();//Reiniciamos la petición
        }

        this.table = new TablaDinamica(refTabla);
    }

    //Definimos nuestro fetch,axios,etc. para obtener los datos, esta petición es la que tomara la tabla para ir solicitando nuevas peticiones
    peticionDatos(){
        return get_data(this.table.page,{ordenar_por_email:this.filtros.mail.value});//Esto sólo simula una peticion GET aquí debe ponerse por ejemplo una petición con FETCH,axios, etc.
    }

    //Se nos regresa la data que nos mando el servidor
    returnDatos(resp){

        if(resp.data.length === 0){//Indicamos a la tabla cuando dejar de solicitar datos, en mi caso la API lo define en data
            this.table.isEnd = true;//Propiedad que indica cuando ya no pedir más datos
            return
        }

        this.table.tableContainer.insertAdjacentHTML( 'beforeend', this.crear_registros(resp.data) );
        this.indicador_total.innerText = resp.total;
    }

    //Depende de las necesidades generamos los registros
    crear_registros(data){
        let html = '';

        data.forEach( (record,index) => {
        
            html += `
            <tr class="${index%2 === 0 ? 'table-primary' : 'table-light'}">
                <th scope="row">${this.table.index++}</th>
                <td>${record.name}</td>
                <td> ${record.email}</td>
            </tr>`
        });
        return html;
    }
}

const tablaInfinita = new Tabla();
tablaInfinita.table.call_data();//inica o reinica las peticiones

