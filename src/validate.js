import * as yup from 'yup'

export const schema = yup.object({
  name: yup
    .string()
    .required('Имя обязательно')
    .min(2, 'Минимум 2 символа'),

  email: yup
    .string()
    .required('Email обязателен')
    .email('Неверный формат email'),

  password: yup
    .string()
    .required('Пароль обязателен')
    .min(6, 'Минимум 6 символов'),

  confirmPassword: yup
    .string()
    .required('Подтвердите пароль')
    .oneOf([yup.ref('password')], 'Пароли не совпадают'),

  age: yup
    .number()
    .typeError('Возраст должен быть числом')
    .required('Возраст обязателен')
    .min(18, 'Минимум 18 лет'),

  agree: yup
    .boolean()
    .oneOf([true], 'Вы должны согласиться с условиями'),
})