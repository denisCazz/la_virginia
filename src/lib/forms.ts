/** Errori di validazione accanto al campo: bordo evidenziato, messaggio sotto, focus sul primo. */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FieldErrors = Record<string, string>;

export function readMessages<T>(el: HTMLElement | null): T {
  return JSON.parse(el?.dataset.messages || '{}') as T;
}

export function clearErrors(form: HTMLFormElement) {
  form.querySelectorAll('[aria-invalid="true"]').forEach((el) => {
    el.removeAttribute('aria-invalid');
    const described = el.getAttribute('aria-describedby');
    if (described?.endsWith('-err')) el.removeAttribute('aria-describedby');
  });
  form.querySelectorAll('.field-error').forEach((el) => el.remove());
}

/** Mostra gli errori e restituisce true se il form è valido. */
export function showErrors(form: HTMLFormElement, errors: FieldErrors) {
  clearErrors(form);
  let first: HTMLElement | null = null;
  for (const [name, message] of Object.entries(errors)) {
    const field = form.elements.namedItem(name);
    if (!(field instanceof HTMLElement)) continue;
    const id = `${form.id}-${name}-err`;
    const note = document.createElement('p');
    note.className = 'field-error';
    note.id = id;
    note.textContent = message;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', id);
    (field.closest('.field') ?? field.parentElement)?.append(note);
    first ??= field;
  }
  first?.focus();
  return !first;
}

/** Toglie l'errore di un campo appena l'utente lo corregge. */
export function clearOnInput(form: HTMLFormElement) {
  form.addEventListener('input', (event) => {
    const field = event.target as HTMLElement;
    if (field.getAttribute('aria-invalid') !== 'true') return;
    field.removeAttribute('aria-invalid');
    const id = field.getAttribute('aria-describedby');
    if (id?.endsWith('-err')) {
      document.getElementById(id)?.remove();
      field.removeAttribute('aria-describedby');
    }
  });
}

export function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}
