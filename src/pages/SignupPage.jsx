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
import { useForm, hasLength, matchesField } from '@mantine/form'

import { useAuthStore } from '../stores/services.js'

const SignupPage = () => {
  const { t } = useTranslation()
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
        t('validation.length'),
      ),
      password: hasLength(
        { min: 6 },
        t('validation.passwordLength'),
      ),
      confirmPassword: matchesField(
        'password',
        t('validation.passwordMatch'),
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
          t('signup.userExists'),
        )
        return
      }

      if (!response.ok) {
        setError('signup.error')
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
          {t('signup.title')}
        </Title>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              label={t('signup.username')}
              autoComplete="username"
              required
              autoFocus
              disabled={loading}
              {...form.getInputProps('username')}
            />

            <PasswordInput
              label={t('signup.password')}
              autoComplete="new-password"
              required
              disabled={loading}
              {...form.getInputProps('password')}
            />

            <PasswordInput
              label={t('signup.confirmPassword')}
              autoComplete="new-password"
              required
              disabled={loading}
              {...form.getInputProps('confirmPassword')}
            />

            {error && (
              <Alert color="red" role="alert">
                {t(error)}
              </Alert>
            )}

            <Button type="submit" fullWidth loading={loading}>
              {t('signup.submit')}
            </Button>

            <Text size="sm" ta="center">
              {t('signup.hasAccount')}{' '}
              <Anchor component={Link} to="/login">
                {t('signup.login')}
              </Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Center>
  )
}

export default SignupPage