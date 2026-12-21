import filter from 'leo-profanity'

filter.loadDictionary('en')
filter.add(filter.getDictionary('ru'))

const cleanText = (text) => filter.clean(text)

export default cleanText