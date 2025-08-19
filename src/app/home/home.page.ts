import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {

  cepInput: string = ''; 
  objeto: any;

  constructor(private router: Router, private http: HttpClient, public toastController: ToastController) {}

  ngOnInit() {}

async buscaCep() {
  const cep = (this.cepInput || '').trim();

  if (!cep) {
    const toast = await this.toastController.create({
      message: 'Por favor, insira um CEP.',
      duration: 2000
    });
    toast.present();
    return;
  }

  if (cep.length !== 8) {
    const toast = await this.toastController.create({
      message: 'O CEP deve ter 8 dígitos.',
      duration: 2000
    });
    toast.present();
    return;
  }

  const toast = await this.toastController.create({
    message: 'Sucesso!',
    duration: 2000
  });
  toast.present();

  this.http.get<any>(`https://viacep.com.br/ws/${cep}/json/`)
    .subscribe(
      res => {
        this.objeto = res;
        console.log(this.objeto);
      },
      async error => {
        const toast = await this.toastController.create({
          message: 'CEP não encontrado. Tente novamente.',
          duration: 2000
        });
        toast.present();
        console.error(error);
      }
    );
}

  

    
  }

