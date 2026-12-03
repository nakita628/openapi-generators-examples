import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      source_lang: v.picklist(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
      filters: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
      ),
      word_id: v.optional(v.string(), 'swimming'),
    }),
  )
  .output(LemmatronSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
