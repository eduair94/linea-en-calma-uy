# Línea en calma

Portal ciudadano independiente que facilita el alta en el Registro Nacional
No Llame de Uruguay.

La aplicación prepara el mensaje correcto según la operadora, valida localmente
el formato de la cédula y abre la aplicación de mensajes. La cédula se procesa
en el navegador y no se envía al servidor de este sitio; solo se transmite a la
operadora cuando la persona confirma el SMS.

> Este proyecto no es un servicio oficial de URSEC ni de ninguna operadora. Ante
> cambios o discrepancias, siempre prevalece la información publicada por los
> organismos competentes.

## Funcionalidades

- Alta móvil para Antel, Claro y Movistar con el formato vigente de cada operadora.
- Canal de alta para líneas fijas Antel.
- Validación local de cédula uruguaya, incluido el dígito verificador.
- Copiado asistido y apertura de la aplicación de mensajes.
- Información sobre plazos, alcance, excepciones y portabilidad.
- Checklist y enlace directo para denunciar incumplimientos ante URSEC.
- Diseño accesible, responsive y sin analítica de uso.

## Fuentes oficiales

- [Cómo inscribir una línea](https://www.gub.uy/unidad-reguladora-servicios-comunicaciones/politicas-y-gestion/inscribo-linea-telefonica-registro-llame)
- [Consultar el Registro Nacional No Llame](https://www.gub.uy/unidad-reguladora-servicios-comunicaciones/no-llame)
- [Denunciar un incumplimiento](https://www.gub.uy/tramites/denuncia-incumplimiento-registro-nacional-no-llame)
- [Decreto 132/022](https://www.impo.com.uy/bases/decretos/132-2022)

La información del sitio fue revisada en julio de 2026.

## Desarrollo local

Requiere Node.js 22.13 o superior.

```bash
npm install
npm run dev
```

Para verificar la versión de producción:

```bash
npm run build
node --test tests/rendered-html.test.mjs
```

## Privacidad y arquitectura

El sitio no tiene base de datos ni endpoints para recibir cédulas. El generador
se ejecuta del lado del cliente y no persiste el dato en `localStorage`, cookies
o analítica. El envío final sucede fuera de la web, en la aplicación de mensajes
del dispositivo.

## Contribuir

Los reportes de errores, propuestas de accesibilidad y actualizaciones de
información oficial son bienvenidos mediante issues o pull requests. Toda
modificación normativa debe incluir un enlace a una fuente oficial vigente.

## Licencia

Distribuido bajo la [licencia MIT](LICENSE).
