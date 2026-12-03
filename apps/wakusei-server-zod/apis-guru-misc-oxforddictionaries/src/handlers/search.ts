import { os } from '@orpc/server'
import * as z from 'zod'
import { WordlistSchema } from '../components'

export const getSearchSourceLang = os
  .route({
    method: 'GET',
    path: '/search/{source_lang}',
    tags: ['Search'],
    summary: 'Retrieve possible matches to input',
    description:
      '\nUse this to retrieve possible [headword](documentation/glossary?term=headword) matches for a given string of text. The results are culculated using headword matching, fuzzy matching, and [lemmatization](documentation/glossary?term=lemma) \n\n  <div id="search"></div>\n',
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
      q: z.string().default('eye').exactOptional(),
      prefix: z
        .union([z.literal('false'), z.literal('true')])
        .default('false')
        .exactOptional(),
      regions: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(WordlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchSourceSearchLanguageTranslationsTargetSearchLanguage = os
  .route({
    method: 'GET',
    path: '/search/{source_search_language}/translations={target_search_language}',
    tags: ['Search'],
    summary: 'Retrieve possible translation matches to input',
    description:
      '\nUse this to find matches in our translation dictionaries.\n\n  <div id="search_translation"></div>\n',
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      source_search_language: z.enum(['en', 'es', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'de', 'pt']),
      target_search_language: z.enum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
      q: z.string().default('eye').exactOptional(),
      prefix: z
        .union([z.literal('false'), z.literal('true')])
        .default('false')
        .exactOptional(),
      regions: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(WordlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
