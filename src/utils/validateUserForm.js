export function validateUserForm(form, isEditing) {
  const errors = []
  if (!form.name || form.name.length < 2) {
    errors.push('Имя должно содержать минимум 2 символа')
  }
  if (!form.login || form.login.length < 3) {
    errors.push('Логин должен содержать минимум 3 символа')
  }
  if (!isEditing && (!form.password || form.password.length < 6)) {
    errors.push('Пароль должен содержать минимум 6 символов')
  }
  return errors
}
