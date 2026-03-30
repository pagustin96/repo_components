# Checkpoint System - Guía de Uso

Este documento explica el sistema de checkpoints para mantener contexto y documentar el progreso del proyecto.

---

## 📋 ¿Qué es un Checkpoint?

Un **checkpoint** es un snapshot documentado del estado del proyecto en un momento específico. Sirve para:

1. **Mantener contexto** cuando las sesiones de desarrollo se reinician
2. **Documentar progreso** de manera estructurada
3. **Tener puntos de referencia** para entender la evolución del proyecto
4. **Facilitar onboarding** de nuevos desarrolladores o colaboradores
5. **Registro histórico** de decisiones y cambios importantes

---

## 🎯 Cuándo Crear un Checkpoint

Crea un nuevo checkpoint cuando:

- ✅ Se completa una **feature mayor** o conjunto de features
- ✅ Se termina una **fase del proyecto** (ej: todas las tareas de un sprint)
- ✅ Se implementa una **especificación completa** (ej: SPECV2.md)
- ✅ Hay un **cambio arquitectónico** significativo
- ✅ Se alcanza un **milestone** del proyecto
- ✅ Antes de empezar **trabajo experimental** o refactoring grande
- ✅ Al final de una **sesión de desarrollo larga** (4+ horas de trabajo continuo)

**NO crear checkpoint para:**
- ❌ Bug fixes menores
- ❌ Cambios de documentación triviales
- ❌ Ajustes de estilo/formato
- ❌ Commits individuales

---

## 📝 Estructura de un Checkpoint

### Nombre del Archivo
```
checkpointN.md
```
Donde `N` es el número secuencial (1, 2, 3, ...).

### Template Recomendado

```markdown
# Checkpoint N - [Título Descriptivo]

**Fecha:** DD de Mes, YYYY
**Estado:** ✅/🚧/❌ [Completado/En Progreso/Bloqueado]
**Features Implementadas:** N features/tasks
**Archivos Nuevos:** N archivos
**Líneas de Código:** ~N líneas

---

## 📋 Resumen Ejecutivo

[Párrafo breve: ¿Qué se logró en este checkpoint?]

---

## 🎯 TAREA/FEATURE 1: [Nombre]

### Objetivo
[¿Qué se buscaba lograr?]

### Archivos Creados/Modificados
```
path/to/files/
├── file1.ext    ✅ Descripción
├── file2.ext    ✅ Descripción
└── file3.ext    ✅ Descripción
```

### Implementación
[Detalles técnicos de la implementación]

### Resultados
[¿Qué se logró?]

---

## 📊 Estadísticas del Checkpoint

- **Archivos Creados:** N
- **Archivos Modificados:** M
- **Líneas de Código:** ~X
- **Features:** N completadas
- **Tests:** N pasando
- **Bugs Resueltos:** N

---

## 🐛 Issues Resueltos

- ✅ [Problema 1] → [Solución]
- ✅ [Problema 2] → [Solución]

---

## 📝 Próximos Pasos Sugeridos

- [ ] Tarea pendiente 1
- [ ] Tarea pendiente 2
- [ ] Mejora futura 1

---

## 🎓 Lecciones Aprendidas

1. [Lección técnica 1]
2. [Lección de proceso 1]
3. [Best practice descubierta]

---

## 📞 Comandos Útiles

```bash
# Comando relevante 1
comando1

# Comando relevante 2
comando2
```

---

## 📄 Archivos Importantes

| Archivo | Descripción |
|---------|-------------|
| `checkpointN.md` | Este archivo |
| `important-file.ext` | Descripción |

---

**Último Update:** Fecha
**Versión:** X.Y.Z
**Status:** ✅ Checkpoint N Completado
**Próximo Checkpoint:** Descripción de lo siguiente
```

---

## 🔄 Proceso de Creación de Checkpoint

### Paso 1: Identificar el Momento

¿Se cumple alguno de los criterios de "Cuándo Crear"?

### Paso 2: Determinar el Número

```bash
# Verificar último checkpoint existente
ls checkpoint*.md | sort -V | tail -1

# Si último es checkpoint2.md, crear checkpoint3.md
```

### Paso 3: Recopilar Información

Antes de escribir, ten claro:

1. **¿Qué se hizo?** Lista de features/tasks completadas
2. **¿Qué archivos?** Nuevos, modificados, eliminados
3. **¿Qué problemas?** Bugs resueltos, blockers superados
4. **¿Qué aprendimos?** Lecciones técnicas o de proceso
5. **¿Qué sigue?** Próximos pasos lógicos

### Paso 4: Escribir el Checkpoint

Usa el template de arriba. Secciones críticas:

- ✅ **Resumen Ejecutivo** - Alguien debe entender en 30 segundos
- ✅ **Archivos** - Lista completa de cambios
- ✅ **Estadísticas** - Números concretos
- ✅ **Próximos Pasos** - Qué viene después
- ⚠️ **Issues Resueltos** - Solo si aplica
- ⚠️ **Lecciones** - Solo si hay insights valiosos

### Paso 5: Referenciar el Checkpoint

En el README principal o en código, agrega referencia:

```markdown
## Historial

- [Checkpoint 3](checkpoint3.md) - Feature X implementada (24/01/2026)
- [Checkpoint 2](checkpoint2.md) - SPECV2 completado (24/01/2026)
- [Checkpoint 1](checkpoint1.md) - Setup inicial (24/01/2026)
```

---

## 🤖 Automatización

### Script para Crear Checkpoint

Puedes crear un script que automatice la creación:

```bash
#!/bin/bash
# create-checkpoint.sh

# Encontrar último checkpoint
LAST=$(ls checkpoint*.md 2>/dev/null | sed 's/checkpoint\([0-9]*\).md/\1/' | sort -n | tail -1)
if [ -z "$LAST" ]; then
    NEXT=1
else
    NEXT=$((LAST + 1))
fi

FILENAME="checkpoint${NEXT}.md"
DATE=$(date "+%d de %B, %Y")

# Crear archivo con template
cat > "$FILENAME" << EOF
# Checkpoint ${NEXT} - [TÍTULO AQUÍ]

**Fecha:** ${DATE}
**Estado:** 🚧 En Progreso
**Features Implementadas:**
**Archivos Nuevos:**

---

## 📋 Resumen Ejecutivo

[TODO: Descripción breve del checkpoint]

---

## 🎯 TAREA 1: [Nombre]

### Objetivo
[TODO]

### Archivos Creados
\`\`\`
[TODO]
\`\`\`

### Implementación
[TODO]

---

## 📊 Estadísticas

- **Archivos:**
- **Líneas de Código:**
- **Features:**

---

**Último Update:** ${DATE}
**Status:** 🚧 En Progreso
EOF

echo "✅ Created ${FILENAME}"
echo "📝 Edit the file to add your checkpoint details"
```

Uso:
```bash
chmod +x create-checkpoint.sh
./create-checkpoint.sh
```

### Git Hook (Pre-Commit)

Para recordarte crear checkpoint en commits grandes:

```bash
#!/bin/bash
# .git/hooks/pre-commit

# Contar archivos staged
STAGED_COUNT=$(git diff --cached --name-only | wc -l)

# Si hay muchos archivos, sugerir checkpoint
if [ "$STAGED_COUNT" -gt 10 ]; then
    echo "⚠️  Large commit detected ($STAGED_COUNT files)"
    echo "💡 Consider creating a checkpoint: ./create-checkpoint.sh"
    echo ""
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi
```

---

## 📌 Best Practices

### DO ✅

1. **Ser específico** - "Implementé product funnel" mejor que "hice cosas"
2. **Incluir números** - Archivos, líneas, features cuantificables
3. **Listar archivos** - Estructura clara de qué cambió
4. **Documentar decisiones** - ¿Por qué se hizo X en vez de Y?
5. **Incluir comandos** - Cómo usar las nuevas features
6. **Listar problemas resueltos** - Para referencia futura
7. **Sugerir próximos pasos** - Mantiene momentum

### DON'T ❌

1. **No seas vago** - "Hice cambios" no dice nada
2. **No omitas archivos** - Todos los cambios deben estar
3. **No asumas conocimiento** - Escribe para alguien nuevo
4. **No incluir código** - Referencia archivos, no copies código
5. **No actualizar checkpoints viejos** - Son snapshots inmutables
6. **No crear por cada commit** - Solo milestones significativos

---

## 🔍 Cómo Usar Checkpoints para Recuperar Contexto

### Escenario 1: Nueva Sesión de Desarrollo

```bash
# 1. Ver último checkpoint
cat checkpoint$(ls checkpoint*.md | sed 's/[^0-9]//g' | sort -n | tail -1).md

# 2. Revisar "Próximos Pasos" del último checkpoint
# 3. Continuar desde ahí
```

### Escenario 2: Onboarding de Colaborador

```bash
# Leer checkpoints en orden
cat checkpoint1.md
cat checkpoint2.md
cat checkpoint3.md
# ...
```

### Escenario 3: Investigar un Cambio

```bash
# Buscar en todos los checkpoints
grep -r "palabra clave" checkpoint*.md

# Ver cuando se implementó algo
grep -n "feature X" checkpoint*.md
```

---

## 📚 Ejemplos de Buenos Checkpoints

### Checkpoint 1 (Setup Inicial)
```markdown
# Checkpoint 1 - Proyecto Setup y Componentes Base

**Fecha:** 24 de Enero, 2026
**Estado:** ✅ Completado
**Componentes:** 110+
**Páginas:** 13

## Resumen
Setup inicial del proyecto con 110+ componentes HTML,
sistema de demo interactivo y documentación completa.

[... detalles completos ...]
```

### Checkpoint 2 (Feature Release)
```markdown
# Checkpoint 2 - SPECV2 Implementation Complete

**Fecha:** 24 de Enero, 2026
**Features:** 3 tareas principales
**Archivos Nuevos:** 16

## Resumen
Implementación completa de Product Funnel (5 páginas),
sistema de screenshots con Playwright, y 7 módulos
JavaScript interactivos.

[... detalles completos ...]
```

---

## 🎯 Checklist para Crear Checkpoint

Antes de publicar un checkpoint, verifica:

- [ ] Número de checkpoint correcto (secuencial)
- [ ] Fecha actual
- [ ] Resumen ejecutivo claro (30 segundos para entender)
- [ ] Lista completa de archivos cambiados
- [ ] Estadísticas con números reales
- [ ] Comandos de uso incluidos
- [ ] Próximos pasos sugeridos
- [ ] Issues resueltos documentados
- [ ] Sin typos obvios
- [ ] Formato markdown correcto

---

## 🔗 Referencias Cruzadas

En cada checkpoint, incluir links a:

- Checkpoint anterior
- Archivos de especificación (ej: SPECV2.md)
- Pull requests (si aplica)
- Issues resueltos (si aplica)
- Documentación relevante

Ejemplo:
```markdown
## Referencias

- [Checkpoint anterior](checkpoint1.md)
- [Especificación](SPECV2.md)
- [Pull Request #123](link)
- [Issue #456](link)
```

---

## 💡 Tips Finales

1. **Escribe para tu yo del futuro** - Asume que no recordarás nada
2. **Escribe para otros** - Alguien más debe poder continuar tu trabajo
3. **Sé honesto** - Si algo no funcionó, documéntalo
4. **Celebra logros** - Un checkpoint es un milestone, reconócelo
5. **Mantén consistencia** - Usa mismo formato en todos
6. **Revisa antes de publicar** - Primera impresión importa

---

**Autor:** Sistema de Checkpoints v1.0
**Fecha:** 24 de Enero, 2026
**Última Actualización:** 24 de Enero, 2026
