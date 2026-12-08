import { Injectable } from '@angular/core'

export interface Noticia {
  id: number
  titulo: string
  resumen: string
  categoria: string
}

/**
 * Servicio global de noticias.
 * Se registra en `providers` de AppModule, por lo que existe una sola
 * instancia compartida por toda la app (inyección de dependencias global).
 */
@Injectable()
export class NoticiasService {
  private noticias: Noticia[] = [
    { id: 1, titulo: 'NativeScript 9 disponible', resumen: 'Nueva versión del framework con mejoras de rendimiento.', categoria: 'Tecnología' },
    { id: 2, titulo: 'Angular en mobile', resumen: 'Cómo reutilizar componentes Angular en apps nativas.', categoria: 'Desarrollo' },
    { id: 3, titulo: 'Side Drawer', resumen: 'Navegación lateral con RadSideDrawer y rutas modulares.', categoria: 'UI' },
    { id: 4, titulo: 'Estilos por plataforma', resumen: 'Archivos .android.css y .ios.css para personalizar cada SO.', categoria: 'Estilos' },
  ]

  buscarTodas(): Noticia[] {
    return this.noticias
  }

  buscarPorId(id: number): Noticia | undefined {
    return this.noticias.find((n) => n.id === id)
  }

  agregar(titulo: string): void {
    const id = this.noticias.length + 1
    this.noticias.push({ id, titulo, resumen: 'Noticia agregada desde la app.', categoria: 'General' })
  }
}
