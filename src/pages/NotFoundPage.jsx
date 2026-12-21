import { Anchor, Center, Stack, Text, Title } from '@mantine/core'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const NotFoundPage = () => {
  const { t } = useTranslation()

  return (
    <Center flex={1}>
      <Stack align="center">
        <Title order={1}>
          {t('notFound.code')}
        </Title>

        <Title order={2}>
          {t('notFound.title')}
        </Title>

        <Text>
          {t('notFound.description')}
        </Text>

        <Anchor component={Link} to="/">
          {t('notFound.home')}
        </Anchor>
      </Stack>
    </Center>
  )
}

export default NotFoundPage