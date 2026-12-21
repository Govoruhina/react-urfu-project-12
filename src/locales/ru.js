export default {
  translation: {
    common: {
      appName: 'Hexlet Chat',
      cancel: 'Отменить',
      submit: 'Отправить',
      retry: 'Повторить',
      delete: 'Удалить',
      rename: 'Переименовать',
      logout: 'Выйти',
    },

    login: {
      title: 'Войти',
      username: 'Ваш ник',
      usernamePlaceholder: 'Введите имя пользователя',
      password: 'Пароль',
      passwordPlaceholder: 'Введите пароль',
      submit: 'Войти',
      noAccount: 'Нет аккаунта?',
      signup: 'Регистрация',
      invalidCredentials: 'Неверные имя пользователя или пароль',
      error: 'Не удалось выполнить вход',
    },

    signup: {
      title: 'Регистрация',
      username: 'Имя пользователя',
      password: 'Пароль',
      confirmPassword: 'Подтвердите пароль',
      submit: 'Зарегистрироваться',
      hasAccount: 'Уже есть аккаунт?',
      login: 'Войти',
      userExists: 'Такой пользователь уже существует',
      error: 'Не удалось зарегистрироваться',
    },

    validation: {
      required: 'Обязательное поле',
      length: 'От 3 до 20 символов',
      passwordLength: 'Не менее 6 символов',
      passwordMatch: 'Пароли должны совпадать',
      unique: 'Должно быть уникальным',
    },

    channels: {
      title: 'Каналы',
      add: 'Добавить канал',
      rename: 'Переименовать канал',
      remove: 'Удалить канал',
      manage: 'Управление каналом',
      name: 'Имя канала',
      confirmRemove: 'Уверены?',
      channelName: '# {{name}}',
      error: 'Не удалось выполнить операцию. Попробуйте ещё раз.',
    },

    chat: {
      message: 'Новое сообщение',
      placeholder: 'Введите сообщение...',
      messagesCount: 'Сообщений: {{count}}',
      loadError: 'Ошибка загрузки',
      loadErrorDescription: 'Не удалось загрузить данные чата',
      sendError: 'Не удалось отправить сообщение. Попробуйте ещё раз.',
    },

    errors: {
      network: 'Ошибка соединения с сервером',
    },

    notFound: {
      code: '404',
      title: 'Страница не найдена',
      description: 'Но вы можете перейти на главную страницу',
      home: 'На главную',
    },

    notifications: {
      channelCreated: 'Канал создан',
      channelRenamed: 'Канал переименован',
      channelRemoved: 'Канал удалён',
      loadError: 'Не удалось загрузить данные',
      networkError: 'Ошибка соединения',
      offline: 'Отсутствует подключение к интернету',
      operationError: 'Не удалось выполнить операцию',
      close: 'Закрыть уведомление',
    },
  },
}