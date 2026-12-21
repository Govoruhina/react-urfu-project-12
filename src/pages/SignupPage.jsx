import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Alert,
  Anchor,
  Button,
  Center,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useForm, hasLength, matchesField } from '@mantine/form'

import useAuthStore from '../stores/authStore.js'

const SignupPage = () => {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },

    validate: {
      username: hasLength(
        { min: 3, max: 20 },
        'От 3 до 20 символов',
      ),
      password: hasLength(
        { min: 6 },
        'Не менее 6 символов',
      ),
      confirmPassword: matchesField(
        'password',
        'Пароли должны совпадать',
      ),
    },
  })

  const handleSubmit = async (values) => {
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/v1/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: values.username,
          password: values.password,
        }),
      })

      if (response.status === 409) {
        form.setFieldError(
          'username',
          'Такой пользователь уже существует',
        )
        return
      }

      if (!response.ok) {
        setError('Не удалось зарегистрироваться')
        return
      }

      const data = await response.json()

      login(data.token, data.username ?? values.username)
      navigate('/', { replace: true })
    } catch {
      setError('Ошибка соединения с сервером')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Center flex={1} p="md">
      <Paper
        withBorder
        shadow="md"
        radius="md"
        p="xl"
        w="100%"
        maw={420}
      >
        <Title order={1} ta="center" mb="xl">
          Регистрация
        </Title>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              label="Имя пользователя"
              autoComplete="username"
              required
              data-autofocus
              disabled={loading}
              {...form.getInputProps('username')}
            />

            <PasswordInput
              label="Пароль"
              autoComplete="new-password"
              required
              disabled={loading}
              {...form.getInputProps('password')}
            />

            <PasswordInput
              label="Подтвердите пароль"
              autoComplete="new-password"
              required
              disabled={loading}
              {...form.getInputProps('confirmPassword')}
            />

            {error && (
              <Alert color="red" role="alert">
                {error}
              </Alert>
            )}

            <Button type="submit" fullWidth loading={loading}>
              Зарегистрироваться
            </Button>

            <Text size="sm" ta="center">
              Уже есть аккаунт?{' '}
              <Anchor component={Link} to="/login">
                Войти
              </Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Center>
  )
}

export default SignupPage