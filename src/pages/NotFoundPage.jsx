import { Anchor, Center, Stack, Text, Title } from '@mantine/core'
import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <Center mih="100vh">
      <Stack align="center">
        <Title order={1}>404</Title>
        <Title order={2}>Страница не найдена</Title>

        <Text>
          Но вы можете перейти на главную страницу
        </Text>

        <Anchor component={Link} to="/">
          На главную
        </Anchor>
      </Stack>
    </Center>
  )
}

export default NotFoundPage