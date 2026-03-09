interface Tourist {
    id: string;           // ID del turista
    name: string;         // Nombre
    lastName: string;     // Apellido
    country: string;      // País de origen
    age: number;          // Edad
    email: string;        // Correo electrónico
    phone: string;        // Teléfono
    place: string;        // Lugar turístico a visitar
}

// URL del backend
const API_URL = 'http://localhost:3001/api/tourists';

// Variable para rastrear si estamos editando
let editingId: string | null = null;

// ── Referencias al DOM ──
const form = document.getElementById('turistaForm') as HTMLFormElement;
const submitBtn = document.getElementById('submitBtn') as HTMLButtonElement;
const cancelBtn = document.getElementById('cancelBtn') as HTMLButtonElement;
const tableBody = document.getElementById('tableBody') as HTMLTableSectionElement;
const turistasTable = document.getElementById('turistasTable') as HTMLTableElement;
const emptyState = document.getElementById('emptyState') as HTMLDivElement;
const countEl = document.getElementById('count') as HTMLSpanElement;

// Campos del formulario
const inputId       = document.getElementById('id')       as HTMLInputElement;
const inputName     = document.getElementById('name')     as HTMLInputElement;
const inputLastName = document.getElementById('lastName') as HTMLInputElement;
const inputCountry  = document.getElementById('country')  as HTMLInputElement;
const inputAge      = document.getElementById('age')      as HTMLInputElement;
const inputEmail    = document.getElementById('email')    as HTMLInputElement;
const inputPhone    = document.getElementById('phone')    as HTMLInputElement;
const selectPlace   = document.getElementById('place')    as HTMLSelectElement;

// ── LEER - Cargar y mostrar turistas ──
async function renderTable(): Promise<void> {
    try {
        const response = await fetch(API_URL);
        const tourists: Tourist[] = await response.json();

        countEl.textContent = tourists.length.toString();

        if (tourists.length === 0) {
            emptyState.style.display = 'block';
            turistasTable.style.display = 'none';
            return;
        }

        emptyState.style.display = 'none';
        turistasTable.style.display = 'table';

        // Generar filas de la tabla
        tableBody.innerHTML = tourists.map((t: Tourist) => `
            <tr>
                <td><strong>${t.id}</strong></td>
                <td>${t.name}</td>
                <td>${t.lastName}</td>
                <td> ${t.country}</td>
                <td>${t.age} años</td>
                <td>${t.email}</td>
                <td>${t.phone}</td>
                <td>${t.place}</td>
                <td>
                    <button class="btn-edit" data-id="${t.id}"> Editar</button>
                    <button class="btn-delete" data-id="${t.id}"> Eliminar</button>
                </td>
            </tr>
        `).join('');

    } catch (error) {
        console.error('Error cargando turistas:', error);
    }
}

// ── CREAR / ACTUALIZAR turista ──
form.addEventListener('submit', async (e: Event) => {
    e.preventDefault();

    // Construir objeto turista con datos del formulario
    const tourist: Tourist = {
        id:       inputId.value.trim(),
        name:     inputName.value.trim(),
        lastName: inputLastName.value.trim(),
        country:  inputCountry.value.trim(),
        age:      parseInt(inputAge.value),
        email:    inputEmail.value.trim(),
        phone:    inputPhone.value.trim(),
        place:    selectPlace.value,
    };

    try {
        if (editingId) {
            // ACTUALIZAR turista existente
            await fetch(`${API_URL}/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tourist)
            });
        } else {
            // CREAR nuevo turista
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tourist)
            });
        }

        resetForm();
        await renderTable();

    } catch (error) {
        console.error('Error guardando turista:', error);
        alert('Error al guardar el turista');
    }
});

// ── EDITAR turista ──
async function handleEdit(id: string): Promise<void> {
    try {
        const response = await fetch(API_URL);
        const tourists: Tourist[] = await response.json();
        const t = tourists.find((t: Tourist) => t.id === id);
        if (!t) return;

        // Llenar formulario con datos del turista
        inputId.value       = t.id;
        inputName.value     = t.name;
        inputLastName.value = t.lastName;
        inputCountry.value  = t.country;
        inputAge.value      = t.age.toString();
        inputEmail.value    = t.email;
        inputPhone.value    = t.phone;
        selectPlace.value   = t.place;

        editingId = id;
        submitBtn.textContent = ' Guardar Cambios';
        cancelBtn.style.display = 'inline-block';

        // Scroll al formulario
        document.getElementById('registro')?.scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error('Error al editar:', error);
    }
}

// ── ELIMINAR turista ──
async function handleDelete(id: string): Promise<void> {
    if (confirm(`¿Estás seguro de eliminar al turista ${id}?`)) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            await renderTable();
        } catch (error) {
            console.error('Error eliminando turista:', error);
            alert('Error al eliminar el turista');
        }
    }
}

// ── CANCELAR edición ──
cancelBtn.addEventListener('click', () => {
    resetForm();
});

// ── Resetear formulario ──
function resetForm(): void {
    form.reset();
    editingId = null;
    submitBtn.textContent = ' Registrar Turista';
    cancelBtn.style.display = 'none';
}

// ── Delegación de eventos en la tabla ──
tableBody.addEventListener('click', (e: Event) => {
    const target = e.target as HTMLElement;
    const id = target.getAttribute('data-id');
    if (!id) return;

    if (target.classList.contains('btn-edit')) {
        handleEdit(id);
    } else if (target.classList.contains('btn-delete')) {
        handleDelete(id);
    }
});

// Cargar tabla al iniciar
renderTable();
