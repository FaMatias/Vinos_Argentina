import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Vino { nombre:string; bodega:string; varietal:string; region:string; tipo:string; notas:string; maridaje:string; temp:string; }
const V=(nombre:string,bodega:string,varietal:string,region:string,tipo:string,notas:string,maridaje:string,temp:string):Vino=>({nombre,bodega,varietal,region,tipo,notas,maridaje,temp});

@Component({selector:'app-root',imports:[FormsModule],templateUrl:'./app.html',styleUrl:'./app.css'})
export class App{
 q=signal(''); region=signal('Todas'); varietal=signal('Todos'); tipo=signal('Todos'); soloFav=signal(false);
 favs=signal<string[]>(JSON.parse(localStorage.getItem('vinos-favs')||'[]'));
 sel=signal<Vino|null>(null);
 vinos:Vino[]=[
  V('Malbec','Catena Zapata','Malbec','Mendoza','Tinto','Ciruela, mora, violeta y especias dulces; taninos redondos de altura.','Asado, vacío, cordero','16–18 °C'),
  V('Malbec','Zuccardi','Malbec','Mendoza','Tinto','Fruta negra fresca, hierbas y mineralidad del Valle de Uco.','Churrasco, provoleta','16–18 °C'),
  V('Malbec','Trapiche','Malbec','Mendoza','Tinto','Fruta madura y cacao, estilo accesible para empezar.','Empanadas de carne, pizza','16–18 °C'),
  V('Malbec','Luigi Bosca','Malbec','Mendoza','Tinto','Clásico de Luján de Cuyo: fruta roja, especias y final largo.','Bife de chorizo','16–18 °C'),
  V('Malbec','Rutini','Malbec','Mendoza','Tinto','Estructurado, fruta negra y vainilla de la crianza.','Asado de tira, quesos duros','16–18 °C'),
  V('Malbec','Salentein','Malbec','Mendoza','Tinto','Valle de Uco: frescura, fruta azul y tanino fino.','Cerdo a la parrilla','16–18 °C'),
  V('Malbec','Colomé','Malbec','Salta','Tinto','Altura extrema calchaquí: fruta intensa, hierbas y energía.','Locro, empanadas salteñas','16–18 °C'),
  V('Malbec','El Esteco','Malbec','Salta','Tinto','Cafayate: fruta madura, especias y sol de altura.','Cabrito, humita','16–18 °C'),
  V('Malbec','Humberto Canale','Malbec','Patagonia','Tinto','Río Negro: fruta roja fresca y elegancia patagónica.','Cordero patagónico','15–17 °C'),
  V('Malbec','Bodega del Fin del Mundo','Malbec','Patagonia','Tinto','Neuquén: fruta negra, especias y viento patagónico.','Asado, ciervo','16–18 °C'),
  V('Cabernet Sauvignon','Catena Zapata','Cabernet Sauvignon','Mendoza','Tinto','Casis, pimiento asado, cedro; estructura firme.','Ojo de bife, quesos curados','17–18 °C'),
  V('Cabernet Sauvignon','Norton','Cabernet Sauvignon','Mendoza','Tinto','Clásico de Luján: fruta negra y taninos presentes.','Carne a la parrilla','17–18 °C'),
  V('Cabernet Franc','Zuccardi','Cabernet Franc','Mendoza','Tinto','Fruta roja, hierbas y frescura; la cepa que crece en Uco.','Provoleta, cerdo','15–17 °C'),
  V('Cabernet Franc','Benegas','Cabernet Franc','Mendoza','Tinto','Elegante, especiado, de viñedos viejos.','Cordero, pasta con ragú','15–17 °C'),
  V('Bonarda','Nieto Senetiner','Bonarda','Mendoza','Tinto','Fruta roja jugosa, suave y amable; gran vino de mesa argentino.','Empanadas, pastas, pizza','15–17 °C'),
  V('Bonarda','Colonia Las Liebres','Bonarda','Mendoza','Tinto','Bonarda de altura, fruta fresca y paso fácil.','Picada, choripán','14–16 °C'),
  V('Syrah','Finca Las Moras','Syrah','San Juan','Tinto','San Juan soleado: fruta negra, pimienta y cuerpo.','Asado, guisos','16–18 °C'),
  V('Syrah','Trapiche','Syrah','Mendoza','Tinto','Especiado y redondo.','Cerdo, empanadas','16–18 °C'),
  V('Pinot Noir','Salentein','Pinot Noir','Mendoza','Tinto','Uco alto: cereza, flores y delicadeza.','Salmón, hongos, pollo','14–16 °C'),
  V('Pinot Noir','Bodega Chacra','Pinot Noir','Patagonia','Tinto','Río Negro: Pinot de referencia, fresco y preciso.','Trucha, aves','14–16 °C'),
  V('Pinot Noir','Otronia','Pinot Noir','Patagonia','Tinto','Chubut, viñedo extremo austral: tensión y fruta roja.','Mariscos, cordero suave','14–16 °C'),
  V('Merlot','Rutini','Merlot','Mendoza','Tinto','Ciruela y chocolate, textura suave.','Pastas, pollo asado','16–18 °C'),
  V('Tannat','El Esteco','Tannat','Salta','Tinto','Potente y especiado, altura calchaquí.','Asado contundente','17–18 °C'),
  V('Petit Verdot','Decero','Petit Verdot','Mendoza','Tinto','Color profundo, violeta y estructura.','Carne madurada','17–18 °C'),
  V('Torrontés','El Esteco','Torrontés','Salta','Blanco','La blanca insignia: jazmín, durazno y frescura de Cafayate.','Empanadas, humita, comida picante suave','8–10 °C'),
  V('Torrontés','Colomé','Torrontés','Salta','Blanco','Aromático y seco, altura calchaquí.','Ceviche, ensaladas','8–10 °C'),
  V('Torrontés','Susana Balbo','Torrontés','Mendoza','Blanco','Versión mendocina, floral y cítrica.','Sushi, mariscos','8–10 °C'),
  V('Chardonnay','Catena Zapata','Chardonnay','Mendoza','Blanco','Altura: fruta blanca, cítricos y mineralidad.','Pollo, pescados con salsa','10–12 °C'),
  V('Chardonnay','Zuccardi','Chardonnay','Mendoza','Blanco','Uco: fresco, preciso, sin exceso de madera.','Mariscos, quesos blandos','10–12 °C'),
  V('Sauvignon Blanc','Salentein','Sauvignon Blanc','Mendoza','Blanco','Cítrico y herbáceo, muy refrescante.','Ensaladas, ceviche','8–10 °C'),
  V('Sauvignon Blanc','Aniello','Sauvignon Blanc','Patagonia','Blanco','Río Negro fresco y salino.','Ostras, pescado blanco','8–10 °C'),
  V('Semillón','Mendel','Semillón','Mendoza','Blanco','Cepa histórica argentina: miel, fruta blanca y textura.','Quesos, pollo','10–12 °C'),
  V('Viognier','Escorihuela Gascón','Viognier','Mendoza','Blanco','Damasco y flores, untuoso.','Comida asiática suave','10–12 °C'),
  V('Rosado de Malbec','Susana Balbo','Malbec','Mendoza','Rosado','Frutilla y frescura, Malbec en clave rosada.','Picada, ensaladas, sushi','8–10 °C'),
  V('Espumoso Extra Brut','Chandon','Chardonnay / Pinot Noir','Mendoza','Espumoso','Método tradicional en Mendoza: burbuja fina y cítricos.','Brindis, mariscos, frituras','6–8 °C'),
  V('Espumoso','Familia Schroeder','Pinot Noir / Chardonnay','Patagonia','Espumoso','Patagonia: frescura y burbuja delicada.','Aperitivo, sushi','6–8 °C'),
  V('Blend','Achaval Ferrer','Malbec / Cabernet','Mendoza','Tinto','Corte mendocino de fruta y estructura.','Asado completo','16–18 °C'),
  V('Blend','Viña Cobos','Malbec / Cabernet','Mendoza','Tinto','Potencia y precisión de Luján y Uco.','Carne madurada','17–18 °C'),
  V('Blend','Pulenta Estate','Malbec / Cabernet','Mendoza','Tinto','Elegancia clásica mendocina.','Cordero, quesos','16–18 °C'),
  V('Malbec','Alta Vista','Malbec','Mendoza','Tinto','Terroir de viñedos seleccionados, fruta y especias.','Vacío a la parrilla','16–18 °C'),
  V('Malbec','Navarro Correas','Malbec','Mendoza','Tinto','Estilo pulido y frutado.','Empanadas, asado','16–18 °C'),
  V('Cabernet Sauvignon','Escorihuela Gascón','Cabernet Sauvignon','Mendoza','Tinto','Casa histórica de Godoy Cruz: estructura y fruta negra.','Bife, guiso de lentejas','17–18 °C'),
 ];
 regiones=['Todas',...new Set(this.vinos.map(v=>v.region))];
 varietales=['Todos',...new Set(this.vinos.map(v=>v.varietal))];
 tipos=['Todos',...new Set(this.vinos.map(v=>v.tipo))];
 filtrados=computed(()=>this.vinos.filter(v=>{
   const t=(v.nombre+v.bodega+v.varietal+v.region+v.notas).toLowerCase();
   return t.includes(this.q().toLowerCase())&&(this.region()==='Todas'||v.region===this.region())&&(this.varietal()==='Todos'||v.varietal===this.varietal())&&(this.tipo()==='Todos'||v.tipo===this.tipo())&&(!this.soloFav()||this.favs().includes(v.bodega+v.nombre));
 }));
 toggle(v:Vino){const k=v.bodega+v.nombre;const f=this.favs().includes(k)?this.favs().filter(x=>x!==k):[...this.favs(),k];this.favs.set(f);localStorage.setItem('vinos-favs',JSON.stringify(f));}
 esFav(v:Vino){return this.favs().includes(v.bodega+v.nombre);}
}
