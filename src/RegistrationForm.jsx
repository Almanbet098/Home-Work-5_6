import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { ToastContainer, toast } from 'react-toastify'
import { schema } from './validate'
import 'react-toastify/dist/ReactToastify.css'

export default function RegistrationForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data) => {
    try {
      const res = await fetch('http://localhost:5000/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        throw new Error('Не удалось отправить форму')
      }

      const result = await res.json()

      console.log(result)
      toast.success('Регистрация успешна')
      reset()
    } catch (e) {
      console.error(e)
      toast.error('Ошибка при отправке')
    }
  }

  const onInvalid = () => {
    toast.error('Исправьте ошибки в форме')
  }

  return (
    <div style={styles.container}>
      <h2>Регистрация</h2>

      <form onSubmit={handleSubmit(onSubmit, onInvalid)} style={styles.form}>
        <input placeholder="Имя" {...register('name')} />
        {errors.name && <span style={styles.error}>{errors.name.message}</span>}

        <input placeholder="Email" {...register('email')} />
        {errors.email && <span style={styles.error}>{errors.email.message}</span>}

        <input type="password" placeholder="Пароль" {...register('password')} />
        {errors.password && <span style={styles.error}>{errors.password.message}</span>}

        <input type="password" placeholder="Подтверждение пароля" {...register('confirmPassword')} />
        {errors.confirmPassword && (
          <span style={styles.error}>{errors.confirmPassword.message}</span>
        )}

        <input type="number" placeholder="Возраст" {...register('age', { valueAsNumber: true })} />
        {errors.age && <span style={styles.error}>{errors.age.message}</span>}

        <label>
          <input type="checkbox" {...register('agree')} />
          Согласен с условиями
        </label>
        {errors.agree && <span style={styles.error}>{errors.agree.message}</span>}

        <button type="submit">Зарегистрироваться</button>
      </form>

      <ToastContainer />
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '400px',
    margin: '50px auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  error: {
    color: '#d32f2f',
    fontSize: '14px',
    textAlign: 'left',
  },
}
