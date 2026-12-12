import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Configuracion } from '../models/Configuracion';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, CommonModule],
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

  public numeroSecreto:number = 0;
  public numeroIntroducido:number | null = null;
  public mensajeJuego:string = "";
  public colorMensaje:string = "";
  public puedeContinuar:boolean = true;

  recogerDatos():void{
    this.datosConfiguracion = new Configuracion(
        this.nombre,
        this.apellidos,
        this.rango,
        this.intentos
    );

    this.juegoIniciado = true;
    console.log(this.datosConfiguracion);

    // como el juego está iniciado
    this.numeroSecreto = this.generarNumeroAleatorio(this.datosConfiguracion.rango);
    this.puedeContinuar = true;
    console.log("El número secreto es :", this.numeroSecreto);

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

  private generarNumeroAleatorio(rango:number):number {

    return Math.floor(Math.random()*rango);
  }

  comprobar():void {

    if(this.numeroIntroducido === null) {
      this.mensajeJuego = "Debe introducir un número";
      this.colorMensaje = "black";
      return;
    }
    if(this.numeroIntroducido === this.numeroSecreto) {
      this.mensajeJuego = "Has ganado";
      this.puedeContinuar = false;
      this.colorMensaje = "green";
    } else if(this.numeroIntroducido > this.numeroSecreto) {
      this.mensajeJuego = "Te pasaste";
      this.colorMensaje = "red";
    } else if(this.numeroIntroducido + 1 === this.numeroSecreto) {
      this.mensajeJuego = "Caliente";
      this.colorMensaje = "orange";
    } else if(this.numeroIntroducido + 2 === this.numeroSecreto) {
      this.mensajeJuego = "Templado";
      this.colorMensaje = "gold";
    } else {
      this.mensajeJuego = "Frio";
      this.colorMensaje = "blue";
    }

    this.datosConfiguracion.intentos --;
    this.numeroIntroducido = null;

    if(this.datosConfiguracion.intentos === 0 && this.puedeContinuar) {
      this.mensajeJuego = "Has agotado todos los intentos.";
      this.colorMensaje = "black";
      this.puedeContinuar = false;
    } 

  }

  jugarOtraVez():void {
    this.juegoIniciado = false;
    this.mensajeJuego = "";
    this.datosConfiguracion.intentos = 0;
  }

  limpiarFormulario():void {
    this.nombre = "";
    this.apellidos = "";
    this.rango = 0;
    this.intentos = 0;

    this.mensajeNombre = "";
    this.mensajeApellidos = "";
    this.mensajeRango = "";
    this.mensajeIntentos ="";
  }
}