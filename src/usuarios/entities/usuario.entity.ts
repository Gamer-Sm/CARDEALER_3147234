export class Usuario {
//constructor
//metodo(funcion) que se ejecuta al crear una instancia de la clase
//dar valor inicial a atributos
constructor(id:number,
            nombre: string,
            apellido: string,
            fechaNacimiento: Date,
            activo: boolean = true

){
    this.id = id;
    this.FirstName = nombre;
    this.LastName = apellido;
    //Inicicializacion
    //por defecto
    //no necesario pasarle un valor = 0

    this.BirthDate = new Date();
    this.Isactive = true;
       


}
id: number;
FirstName: string;
LastName: string;
BirthDate: Date; 
Isactive: boolean;
}
