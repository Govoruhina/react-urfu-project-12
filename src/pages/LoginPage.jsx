import {
  Button,
  Center,
  Paper,
  PasswordInput,
  Stack,
  TextInput,
  Title,
} from '@mantine/core'
import { useForm } from '@mantine/form'

const LoginPage = () => {
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
  })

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

        <form onSubmit={form.onSubmit(() => {})}>
          <Stack>
            <TextInput
              label="Ваш ник"
              placeholder="Введите имя пользователя"
              autoComplete="username"
              {...form.getInputProps('username')}
            />

            <PasswordInput
              label="Пароль"
              placeholder="Введите пароль"
              autoComplete="current-password"
              {...form.getInputProps('password')}
            />

            <Button type="submit" fullWidth>
              Войти
            </Button>
          </Stack>
        </form>
      </Paper>
    </Center>
  )
}

export default LoginPage