

class TablaDinamica{

    constructor({contenedorTabla,contenidoTabla,callbackData,callServer}){

        this.container_data = contenedorTabla; //Contenedor de la tabla
        this.tableContainer = contenidoTabla; //Contenido donde se mostraran los datos

        this.callback_data = callbackData;//Función a la que le devolveremos los datos
        this.callServer = callServer;//Función en la cual solicitaremos los datos al servidor

        this.page = 1;
        this.load = false;
        this.isEnd = false;
        this.index = 1;

        this.container_data.addEventListener('scroll', () => {
            const { scrollTop, scrollHeight, clientHeight } = this.container_data;
            // Si falta menos de 200px para el final del scroll
            if ((scrollHeight - scrollTop - clientHeight) < 200 && !this.load && !this.isEnd) {
                this.obtener_datos();
            }
        });

    }

    call_data(){
        this.page = 1;
        this.load = false;
        this.isEnd = false;
        this.index = 1;
        this.tableContainer.innerHTML = '';
        this.obtener_datos();
        this.posicion_top();
    }

    posicion_top(){
        this.container_data.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    async obtener_datos(){

        if(this.load || this.isEnd)
            return;
        
        this.load = true;
        const resp = await this.callServer();
        this.load = false;

        this.callback_data(resp);

        this.page += 1;
        
    }

}

