var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// URL del backend
const API_URL = 'http://localhost:3001/api/tourists';
// Variable para rastrear si estamos editando
let editingId = null;
// ── Referencias al DOM ──
const form = document.getElementById('turistaForm');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const tableBody = document.getElementById('tableBody');
const turistasTable = document.getElementById('turistasTable');
const emptyState = document.getElementById('emptyState');
const countEl = document.getElementById('count');
// Campos del formulario
const inputId = document.getElementById('id');
const inputName = document.getElementById('name');
const inputLastName = document.getElementById('lastName');
const inputCountry = document.getElementById('country');
const inputAge = document.getElementById('age');
const inputEmail = document.getElementById('email');
const inputPhone = document.getElementById('phone');
const selectPlace = document.getElementById('place');
// ── LEER - Cargar y mostrar turistas ──
function renderTable() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(API_URL);
            const tourists = yield response.json();
            countEl.textContent = tourists.length.toString();
            if (tourists.length === 0) {
                emptyState.style.display = 'block';
                turistasTable.style.display = 'none';
                return;
            }
            emptyState.style.display = 'none';
            turistasTable.style.display = 'table';
            // Generar filas de la tabla
            tableBody.innerHTML = tourists.map((t) => `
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
        }
        catch (error) {
            console.error('Error cargando turistas:', error);
        }
    });
}
// ── CREAR / ACTUALIZAR turista ──
form.addEventListener('submit', (e) => __awaiter(this, void 0, void 0, function* () {
    e.preventDefault();
    // Construir objeto turista con datos del formulario
    const tourist = {
        id: inputId.value.trim(),
        name: inputName.value.trim(),
        lastName: inputLastName.value.trim(),
        country: inputCountry.value.trim(),
        age: parseInt(inputAge.value),
        email: inputEmail.value.trim(),
        phone: inputPhone.value.trim(),
        place: selectPlace.value,
    };
    try {
        if (editingId) {
            // ACTUALIZAR turista existente
            yield fetch(`${API_URL}/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tourist)
            });
        }
        else {
            // CREAR nuevo turista
            yield fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tourist)
            });
        }
        resetForm();
        yield renderTable();
    }
    catch (error) {
        console.error('Error guardando turista:', error);
        alert('Error al guardar el turista');
    }
}));
// ── EDITAR turista ──
function handleEdit(id) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        try {
            const response = yield fetch(API_URL);
            const tourists = yield response.json();
            const t = tourists.find((t) => t.id === id);
            if (!t)
                return;
            // Llenar formulario con datos del turista
            inputId.value = t.id;
            inputName.value = t.name;
            inputLastName.value = t.lastName;
            inputCountry.value = t.country;
            inputAge.value = t.age.toString();
            inputEmail.value = t.email;
            inputPhone.value = t.phone;
            selectPlace.value = t.place;
            editingId = id;
            submitBtn.textContent = '💾 Guardar Cambios';
            cancelBtn.style.display = 'inline-block';
            // Scroll al formulario
            (_a = document.getElementById('registro')) === null || _a === void 0 ? void 0 : _a.scrollIntoView({ behavior: 'smooth' });
        }
        catch (error) {
            console.error('Error al editar:', error);
        }
    });
}
// ── ELIMINAR turista ──
function handleDelete(id) {
    return __awaiter(this, void 0, void 0, function* () {
        if (confirm(`¿Estás seguro de eliminar al turista ${id}?`)) {
            try {
                yield fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                yield renderTable();
            }
            catch (error) {
                console.error('Error eliminando turista:', error);
                alert('Error al eliminar el turista');
            }
        }
    });
}
// ── CANCELAR edición ──
cancelBtn.addEventListener('click', () => {
    resetForm();
});
// ── Resetear formulario ──
function resetForm() {
    form.reset();
    editingId = null;
    submitBtn.textContent = '➕ Registrar Turista';
    cancelBtn.style.display = 'none';
}
// ── Delegación de eventos en la tabla ──
tableBody.addEventListener('click', (e) => {
    const target = e.target;
    const id = target.getAttribute('data-id');
    if (!id)
        return;
    if (target.classList.contains('btn-edit')) {
        handleEdit(id);
    }
    else if (target.classList.contains('btn-delete')) {
        handleDelete(id);
    }
});
// Cargar tabla al iniciar
renderTable();
