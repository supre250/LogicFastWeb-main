# 🪟 Ventana de Servicios AMIPRO & LogicFast

## 🎯 **Propósito**
Ventana independiente que muestra únicamente los servicios de AMIPRO & LogicFast, diseñada para ser integrada en otras aplicaciones o mostrada como ventana modal.

## 🎨 **Características de la Ventana**

### ✅ **Estructura Simplificada:**
- **Sin navegación** - Solo contenido de servicios
- **Sin hero section** - Enfoque directo en servicios
- **Sin secciones adicionales** - Solo AMIPRO & LogicFast
- **Diseño centrado** - Contenido principal en el centro

### 🎨 **Diseño Visual:**

#### **Colores Corporativos:**
- 🟡 **AMIPRO Yellow** `#FFD600` - Amarillo institucional
- 🟢 **LogicFast Green** `#8BC34A` - Verde tecnológico  
- 🔵 **LogicFast Blue** `#2196F3` - Azul digital
- ⚫ **Dark Gray** `#333333` - Tipografía principal
- ⚪ **White** `#FFFFFF` - Fondos y contraste

#### **Elementos de Diseño:**
- **Fondo degradado** - Gris LogicFast a gris AMIPRO
- **Párrafo de unión** - Destacado con borde amarillo
- **Separador visual** - Línea de gradiente
- **Tarjetas de servicios** - Fondo blanco con sombras
- **Barras de color** - Identificación por empresa

## 📋 **Contenido de la Ventana**

### **1. Párrafo de Unión:**
```
AMIPRO & LogicFast se han unido para ofrecer una solución integral de transporte escolar e institucional, 
combinando la experiencia en servicios de transporte de AMIPRO con la innovación tecnológica de LogicFast. 
Esta alianza estratégica garantiza seguridad, eficiencia y soporte integral para instituciones educativas y familias.
```

### **2. Servicios de AMIPRO (9 servicios):**
- ✅ Transporte escolar e institucional climatizado
- ✅ Capacitación continua en normativa de tránsito
- ✅ Tests psicológicos para conductores
- ✅ Mantenimientos preventivos
- ✅ Revisiones técnicas periódicas
- ✅ Termofumigación recurrente
- ✅ Uniformes personalizados
- ✅ Diseño de rutas adaptadas
- ✅ Servicio personalizado para instituciones

### **3. Servicios de LogicFast (8 servicios):**
- ✅ GeoPlanet: geolocalización en tiempo real
- ✅ Sistema de facturación electrónica
- ✅ Sistema de seguridad a bordo
- ✅ Oficina virtual
- ✅ Capacitación en aplicaciones móviles
- ✅ Evaluaciones psicológicas y soporte médico
- ✅ Control de calidad continuo
- ✅ ProFleet y Pulse: gestión de flotas

### **4. Servicios en Colaboración (6 servicios):**
- ✅ Integración de rutas escolares con geolocalización
- ✅ Reportes en tiempo real
- ✅ Atención inmediata ante incidentes
- ✅ Diseño de señalética adaptada
- ✅ Plan de educación continua 2023
- ✅ Uniformes que refuerzan identidad institucional

## 🎨 **Elementos Visuales**

### **Párrafo de Unión:**
- **Fondo:** Gradiente blanco a gris LogicFast
- **Borde izquierdo:** 4px amarillo AMIPRO
- **Icono flotante:** 🤝 con fondo blanco circular
- **Texto destacado:** "AMIPRO & LogicFast" en azul
- **Sombra:** Efecto de profundidad

### **Separador Visual:**
- **Línea:** 100px de ancho, 3px de alto
- **Gradiente:** Amarillo AMIPRO a azul LogicFast
- **Posición:** Centrado entre secciones

### **Tarjetas de Servicios:**
- **Fondo:** Blanco con sombras elegantes
- **Barras de color:** Identificación visual por empresa
- **Hover effects:** Elevación y sombras dinámicas
- **Iconos de check:** Lista visual atractiva

## 📱 **Botón WhatsApp**

### **Características:**
- **Posición:** Fijo en esquina inferior derecha
- **Tamaño:** 65px con borde blanco
- **Gradiente:** Verde WhatsApp dinámico
- **Animación:** Pulso continuo
- **Hover:** Rotación 5° + escala 115%

## 📱 **Responsive Design**

### **Desktop:**
- Grid de 3 columnas
- Espaciado amplio
- Efectos hover completos

### **Tablet:**
- Grid adaptativo
- Espaciado medio
- Efectos hover mantenidos

### **Móvil:**
- Grid de 1 columna
- Espaciado compacto
- Botón WhatsApp reducido

## 🚀 **Ventajas de la Ventana**

### **Para Integración:**
- ✅ **Ligera** - Solo CSS necesario
- ✅ **Independiente** - Sin dependencias externas
- ✅ **Responsive** - Adaptable a cualquier tamaño
- ✅ **Modular** - Fácil de integrar

### **Para el Usuario:**
- ✅ **Enfoque claro** - Solo servicios relevantes
- ✅ **Navegación simple** - Sin distracciones
- ✅ **Información completa** - Todos los servicios
- ✅ **Contacto directo** - WhatsApp visible

## 🎯 **Casos de Uso**

### **1. Ventana Modal:**
```javascript
// Abrir como ventana modal
const modal = document.createElement('div');
modal.innerHTML = serviciosHTML;
document.body.appendChild(modal);
```

### **2. Iframe Embed:**
```html
<iframe src="servicios.html" width="100%" height="600px"></iframe>
```

### **3. Componente React:**
```jsx
<ServiciosWindow />
```

### **4. Ventana Popup:**
```javascript
window.open('servicios.html', 'servicios', 'width=800,height=600');
```

## 📊 **Especificaciones Técnicas**

### **Archivos:**
- `index.html` - Estructura HTML
- `style.css` - Estilos CSS
- Sin JavaScript - Solo CSS puro

### **Dependencias:**
- Google Fonts (Inter, Poppins)
- Font Awesome (iconos)
- Sin librerías adicionales

### **Tamaño:**
- **HTML:** ~3KB
- **CSS:** ~8KB
- **Total:** ~11KB

## 🎉 **Resultado Final**

### ✅ **Ventana Optimizada:**
- 🪟 **Solo servicios** - Enfoque en contenido
- 🎨 **Diseño corporativo** - Colores AMIPRO & LogicFast
- 📱 **Responsive** - Perfecto en todos los dispositivos
- 🚀 **Ligera** - Carga rápida
- 🔗 **Integrable** - Fácil de usar en otras aplicaciones

**¡La ventana de servicios está lista para ser integrada en cualquier aplicación!** 🪟✨
