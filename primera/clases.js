// Clases de licencia. El material de cada una esta en contenido.js y clase-*.js
const CLASES=[
{id:"B",g:"No profesionales",t:"Autos y camionetas",d:"Vehículos particulares",ic:"auto"},
{id:"C",g:"No profesionales",t:"Motos y motonetas",d:"Vehículos de dos o tres ruedas con motor",ic:"moto"},
{id:"A1",g:"Profesionales",t:"Taxis",d:"Transporte de pasajeros en taxi",ic:"taxi"},
{id:"A2",g:"Profesionales",t:"Buses pequeños",d:"También taxis y ambulancias",ic:"bus"},
{id:"A3",g:"Profesionales",t:"Buses y transporte escolar",d:"Sin límite de asientos",ic:"bus"},
{id:"A4",g:"Profesionales",t:"Camiones simples",d:"Carga de más de 3.500 kg",ic:"camion"},
{id:"A5",g:"Profesionales",t:"Camiones articulados",d:"Carga simple o articulada de más de 3.500 kg",ic:"camion"},
{id:"D",g:"Especial",t:"Maquinaria",d:"Tractores, palas mecánicas y similares",ic:"tractor"}];
const claseDe=id=>CLASES.find(c=>c.id==id)||CLASES[0];
const exT=id=>{const e=PK(id).ex;return `${e.n} preguntas en ${e.min} minutos. Se aprueba con ${e.ok} de ${e.max} ${e.dob?"puntos":"respuestas correctas"}.`};
const icono=k=>{const c="var(--ink)",f="var(--bg)";return `<svg viewBox="12 22 76 56" aria-hidden="true">${{auto:CAR(50,50,1.5,c,f),taxi:CAR(50,53,1.45,c,f)+`<path d="M41 22h18v7H41z" fill="#f5c94a" stroke="${c}" stroke-width="2"/>`,bus:BUS(50,50,1.15,c,f),camion:CAM(50,50,1.15,c),
moto:`<g fill="none" stroke="${c}" stroke-width="5"><circle cx="28" cy="62" r="11"/><circle cx="73" cy="62" r="11"/></g><path d="M23 42h20l7 6 12-6-4-10h11l7 24-17 10H38z" fill="${c}"/>`,
tractor:`<path d="M40 28h22v20h16v14H36V44z" fill="${c}"/><path d="M46 33h11v13H46z" fill="${f}"/><circle cx="38" cy="60" r="15" fill="${c}" stroke="${f}" stroke-width="3"/><circle cx="38" cy="60" r="5" fill="${f}"/><circle cx="74" cy="66" r="9" fill="${c}" stroke="${f}" stroke-width="3"/><path d="M70 36h4v12h-4z" fill="${c}"/>`}[k]}</svg>`};
