import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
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
import { useForm } from '@mantine/form'
import { useAuthStore } from '../stores/services.js'

const LoginPage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const form = useForm({
  initialValues: {
    username: '',
    password: '',
  },
  validate: {
    username: (value) => (
      value.trim() ? null : 'Обязательное поле'
    ),
    password: (value) => (
      value ? null : 'Обязательное поле'
    ),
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
        setError('login.invalidCredentials')
        return
      }

      if (!response.ok) {
        setError('login.error')
        return
      }

      const data = await response.json()

      login(data.token, data.username ?? values.username)
      navigate('/', { replace: true })
    } catch {
      setError('errors.network')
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
          {t('login.title')}
        </Title>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              label={t('login.username')}
              placeholder={t('login.usernamePlaceholder')}
              autoComplete="username"
              autoFocus
              disabled={loading}
              {...form.getInputProps('username')}
            />

            <PasswordInput
              label={t('login.password')}
              placeholder={t('login.passwordPlaceholder')}
              autoComplete="current-password"
              disabled={loading}
              {...form.getInputProps('password')}
            />

            {error && (
              <Alert color="red" role="alert">
                {t(error)}
              </Alert>
            )}

            <Button type="submit" fullWidth loading={loading}>
              {t('login.submit')}
            </Button>

            <Text size="sm" ta="center">
              {t('login.noAccount')}{' '}
              <Anchor component={Link} to="/signup">
                {t('login.signup')}
              </Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Center>
  )
}

export default LoginPage