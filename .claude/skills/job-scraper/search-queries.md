# Search Queries para Rodrigo Caballero — Soporte TI en Madrid

## Portales CLI instalados (primarios para `/scrape`)

`/scrape` descubre automáticamente todos los portales bajo `.agents/skills/*/SKILL.md` y ejecuta su CLI primero. Este repositorio incluye CLIs para los portales españoles: `tecnoempleo-search`, `infojobs-search`, `ticjob-search`, `itjobs-search`, `jobfluent-search`, `eures-search`, `indeed-search`, `infoempleo-search`, `talent-search`, `trabajos-search`, `jobrapido-search`, `jobijoba-search`, `randstad-search`, `michaelpage-search`, `jobtoday-search`, `linkedin-search` y más. No es necesario añadir líneas `site:` para estos portales ya instalados.

Las plantillas de consulta `site:` de este archivo son el **fallback de WebSearch** — para portales sin CLI o cuando un CLI falla.

**Idioma:** todas las consultas en español (único idioma de trabajo declarado).

## Portales de búsqueda

Primarios (portales de empleo españoles — ya cubiertos por CLIs):
- **tecnoempleo.com** — IT/Telecomunicaciones, cubierto por `tecnoempleo-search`
- **infojobs.net** — portal general español más grande, cubierto por `infojobs-search`
- **ticjob.es** — IT especializado, cubierto por `ticjob-search`
- **itjobs.es** — IT, cubierto por `itjobs-search`
- **indeed.es** — agregador general, cubierto por `indeed-search`
- **infoempleo.com** — portal general, cubierto por `infoempleo-search`
- **linkedin.com/jobs** — cubierto por `linkedin-search`

Secundarios (páginas de empleo corporativas vía Google):
- Búsquedas directas con `site:` para empresas objetivo conocidas

## Categorías de consulta

### Prioridad 1: Helpdesk / Soporte TI N1-N2 (rol principal)

Máxima coincidencia con la trayectoria y habilidades de Rodrigo.

```
site:tecnoempleo.com "técnico soporte" Madrid
site:tecnoempleo.com "helpdesk" Madrid
site:tecnoempleo.com "soporte N1" Madrid OR "soporte N2" Madrid
site:infojobs.net "técnico soporte" Madrid
site:infojobs.net "helpdesk" Madrid
site:infojobs.net "técnico microinformática" Madrid
site:ticjob.es "soporte técnico" Madrid
site:linkedin.com/jobs "técnico soporte TI" Madrid
site:linkedin.com/jobs "helpdesk N1 N2" Madrid España
site:indeed.es "técnico soporte" Madrid
```

### Prioridad 2: Soporte Onsite / Field Technician / Desktop Support

Variantes del mismo perfil con distintos nombres de puesto.

```
site:tecnoempleo.com "soporte onsite" Madrid
site:tecnoempleo.com "técnico informático" Madrid
site:infojobs.net "soporte presencial" Madrid
site:infojobs.net "técnico campo" Madrid
site:infojobs.net "desktop support" Madrid
site:linkedin.com/jobs "field technician" Madrid España
site:linkedin.com/jobs "soporte informático presencial" Madrid
site:infoempleo.com "técnico soporte informático" Madrid
```

### Prioridad 3: Administración de Sistemas (Windows / Active Directory)

Evolución natural hacia roles de sysadmin junior o administración de puestos.

```
site:tecnoempleo.com "administrador sistemas" Windows Madrid
site:tecnoempleo.com "Active Directory" Madrid
site:tecnoempleo.com "SCCM" Madrid OR "administrador puestos" Madrid
site:infojobs.net "administrador sistemas" Windows Madrid
site:infojobs.net "Active Directory" Madrid
site:linkedin.com/jobs "sysadmin junior" Madrid España
site:linkedin.com/jobs "administrador Windows" Madrid
```

### Prioridad 4: Monitorización de Infraestructura / NOC

Basado en experiencia en BBVA (Nagios/Cacti/VMware, turno 24x7).

```
site:tecnoempleo.com "monitorización" Nagios Madrid
site:tecnoempleo.com "NOC" Madrid OR "centro de operaciones" Madrid
site:infojobs.net "técnico monitorización" Madrid
site:linkedin.com/jobs "NOC analyst" Madrid España
site:linkedin.com/jobs "monitoring engineer" Madrid
```

### Prioridad 5: Empresas objetivo — páginas de empleo corporativas

Búsquedas directas en webs de empleo de empresas objetivo.

```
site:jobs.indra.es "soporte" OR "helpdesk"
site:empleo.capgemini.com "soporte" OR "técnico sistemas"
site:careers.accenture.com "helpdesk" Madrid
site:empleo.nttdata.com "soporte" Madrid
site:empleo.evolutio.es "soporte" OR "técnico"
site:trabajaen.es (Banco Santander) "soporte TI" OR "helpdesk"
```

## Filtro de ubicación

Verificar que la oferta esté dentro de la distancia de desplazamiento aceptable desde Móstoles:
- **Madrid capital y todos los municipios del área metropolitana:** PASS
- **Boadilla del Monte, Alcorcón, Leganés, Getafe, Fuenlabrada, Parla, Pinto:** PASS (muy cerca)
- **Corredor del Henares (Alcalá, Torrejón), Pozuelo, Las Rozas, Majadahonda:** PASS (aceptable)
- **Toledo, Guadalajara ciudad o más lejos:** FAIL — demasiado lejos sin reubicación
- **Remoto 100%:** FLAG — discutir con el candidato

## Filtro de idioma

Solo español. Un puesto que requiera inglés como condición laboral debe ser marcado (FLAG) dado que Rodrigo no ha declarado inglés en su perfil de idiomas. No se excluye automáticamente, pero se presenta para su decisión.

## Filtro de fecha

Solo incluir ofertas publicadas en los últimos 14 días, o con fecha límite de solicitud aún vigente. Si la fecha de publicación no puede determinarse, incluir pero marcar como "fecha desconocida".

## Adaptar las consultas

Si el usuario especifica un área de enfoque, seleccionar las consultas de la categoría correspondiente y generar 2-3 consultas personalizadas adicionales. Ejemplos:
- `/scrape helpdesk` → consultas de Prioridad 1 + variantes de "helpdesk" y "service desk"
- `/scrape sysadmin` → consultas de Prioridad 3 + variantes de "administrador sistemas" y "AD"
- `/scrape banca` → prioridades 1-2 filtradas por empresas del sector financiero en Madrid

