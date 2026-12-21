import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Button,
  Center,
  Paper,
  PasswordInput,
  Stack,
  TextInput,
  Title,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import useAuthStore from '../stores/authStore.js'

const LoginPage = () => {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
  })

  const handleSubmit = async (values) => {
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/v1/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })

      if (response.status === 401) {
        setError('Неверные имя пользователя или пароль')
        return
      }

      if (!response.ok) {
        setError('Не удалось выполнить вход')
        return
      }

      const data = await response.json()

      login(data.token, data.username)
      navigate('/', { replace: true })
    } catch {
      setError('Ошибка соединения с сервером')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Center mih="100vh" p="md">
      <Paper
        withBorder
        shadow="md"
        radius="md"
        p="xl"
        w="100%"
        maw={420}
      >
        <Title order={1} ta="center" mb="xl">
          Войти
        </Title>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              label="Ваш ник"
              placeholder="Введите имя пользователя"
              autoComplete="username"
              required
              {...form.getInputProps('username')}
            />

            <PasswordInput
              label="Пароль"
              placeholder="Введите пароль"
              autoComplete="current-password"
              required
              {...form.getInputProps('password')}
            />

            {error && (
              <Alert color="red" role="alert">
                {error}
              </Alert>
            )}

            <Button
              type="submit"
              fullWidth
              loading={loading}
            >
              Войти
            </Button>
          </Stack>
        </form>
      </Paper>
    </Center>
  )
}

export default LoginPage