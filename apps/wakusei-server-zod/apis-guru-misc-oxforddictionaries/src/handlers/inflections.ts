import { os } from '@orpc/server'
import * as z from 'zod'
import { LemmatronSchema } from '../components'

export const getInflectionsSourceLangWordIdFilters = os
  .route({
    method: 'GET',
    path: '/inflections/{source_lang}/{word_id}/{filters}',
    tags: ['Lemmatron'],
    summary: 'Check a word exists in the dictionary and retrieve its root form',
    description:
      '\nUse this to check if a word exists in the dictionary, or what \'root\' form it links to (e.g., swimming > swim). The response tells you the possible [lemmas](documentation/glossary?term=lemma) for a given [inflected](documentation/glossary?term=inflection) word. This can then be combined with other endpoints to retrieve more information.\n\n  <div id="lemmatron"></div>\n',
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      source_lang: z.enum(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
      filters: z.preprocess((val) => {
        if (typeof val !== 'string') return val
        const text = val
        return text === '' ? [] : text.split(',')
      }, z.string().default('grammaticalFeatures=singular,past;lexicalCategory=noun')),
      word_id: z.string().default('swimming'),
    }),
  )
  .output(LemmatronSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
