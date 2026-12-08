import { Component } from '@angular/core';
import { Configuracion } from '../models/Configuracion';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-configuracion',
  styleUrl: './configuracion.css',
  templateUrl: './configuracion.html',
})
export class ConfiguracionComponent {
  
  public nombre:string = "";
  public apellidos:string = "";
  public rango:number = 0;
  public intentos:number = 0;

  public mensajeNombre:string = "";
  public mensajeApellidos:string = "";
  public mensajeRango:string = "";
  public mensajeIntentos:string ="";

  public datosConfiguracion : Configuracion = new Configuracion("","",0,0);

  public juegoIniciado:boolean = false;

  recogerDatos():void{
    this.datosConfiguracion = new Configuracion(
        this.nombre,
        this.apellidos,
        this.rango,
        this.intentos
    );

    this.juegoIniciado = true;
    console.log(this.datosConfiguracion);
    
  }

  validarNombre():void{
    if(this.nombre.trim() === "") {
      this.mensajeNombre = "❌ El nombre no puede estar vacío";
    } else {
      this.mensajeNombre = "✅";
    }
  }

  validarApellidos():void{
    if(this.apellidos.trim() === "") {
      this.mensajeApellidos = "❌ El apellido no puede estar vacío";
    } else {
      this.mensajeApellidos = "✅";
    }
  }

  validarRango():void{
    if(this.rango < 4 || this.rango === null) {
      this.mensajeRango = "❌ Rango mínimo 4";
    } else {
      this.mensajeRango = "✅";
    }
  }

  validarIntentos():void{
    if(this.intentos <= 0 || this.intentos === null) {
      this.mensajeIntentos = "❌ Mínimo 1 intento";
    } else {
      this.mensajeIntentos = "✅";
    }
  }

  formularioValido():boolean{
    if(this.nombre.trim() === "" || this.apellidos.trim() === "" || this.rango < 4 || this.rango === null || this.intentos <=0 || this.intentos === null) {
      return false;
    }
    return true;
  }

}
