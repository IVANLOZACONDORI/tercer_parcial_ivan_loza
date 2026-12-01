# Contact Us | Atomic Design
Proyecto web Next.js + React (JavaScript/JSX), no React Native nativo. Requiere Node.js 20 o superior.

## Ejecutar
```bash
npm install
npm run dev
```
Abrir http://localhost:3000. Para comprobar compilacion: `npm run build`.

## Arquitectura
- atoms: Icon, Text, BackButton, SocialLink.
- molecules: ContactItem, SocialLinks.
- organisms: ContactHeader, ContactIllustration, ContactDetails.
- templates: ContactTemplate.
- app/page.jsx: pagina final.
- public/support.svg: ilustracion vectorial recreada a partir de la referencia.

## GitHub
Crear un repositorio vacio llamado `contact-us-atomic` en GitHub (sin README inicial). El archivo `docs/contact-us.bundle` contiene cuatro commits locales; para conservarlos, desde la carpeta superior ejecutar:
```bash
git clone contact-us/docs/contact-us.bundle contact-us-git
cd contact-us-git
git remote set-url origin https://github.com/TU_USUARIO/contact-us-atomic.git
git push -u origin main
```
Para subir cada etapa por separado, consultar el documento Word. Los enlaces sociales apuntan a las portadas de cada red hasta disponer de perfiles oficiales. El numero y direccion proceden de la referencia; no se verificaron como datos reales. El boton vuelve al historial o a la ruta principal.
