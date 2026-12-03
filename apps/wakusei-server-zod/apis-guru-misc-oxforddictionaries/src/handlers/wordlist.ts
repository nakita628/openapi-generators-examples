import { os } from '@orpc/server'
import * as z from 'zod'
import { WordlistSchema } from '../components'

export const getWordlistSourceLangFiltersAdvanced = os
  .route({
    method: 'GET',
    path: '/wordlist/{source_lang}/{filters_advanced}',
    tags: ['Wordlist'],
    summary: 'Retrieve list of words for category with advanced options',
    description:
      'Use this to apply more complex filters to the [list of words](documentation/glossary?term=wordlist). For example, you may only want to filter out words for which all [senses](documentation/glossary?term=sense) match the filter, or only its \'prime sense\'. You can also filter by word length or match by substring (prefix). \n\n  <div id="wordlist_advanced"></div>\n',
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
      filters_advanced: z.string().default('lexicalCategory=Noun;domains=sport'),
      exclude: z.string().exactOptional(),
      exclude_senses: z.string().exactOptional(),
      exclude_prime_senses: z.string().exactOptional(),
      word_length: z.string().default('>5,<10').exactOptional(),
      prefix: z.string().default('goal').exactOptional(),
      exact: z
        .union([z.literal('false'), z.literal('true')])
        .default('false')
        .exactOptional(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(WordlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordlistSourceLangFiltersBasic = os
  .route({
    method: 'GET',
    path: '/wordlist/{source_lang}/{filters_basic}',
    tags: ['Wordlist'],
    summary: 'Retrieve a list of words in a category',
    description:
      '\nUse this to retrieve a [list of words](documentation/glossary?term=wordlist) for particular [domain](documentation/glossary?term=domain), [lexical category](documentation/glossary?term=lexicalcategory), [register](documentation/glossary?term=registers) and/or [region](documentation/glossary?term=regions). View the full list of possible filters using the filters Utility endpoint.  The response only includes [headwords](documentation/glossary?term=headword), not all their possible [inflections](documentation/glossary?term=inflection). If you require a full [wordlist](documentation/glossary?term=wordlist) including [inflected forms](documentation/glossary?term=inflection), contact us and we can help.\n\n  <div id="wordlist"></div>\n',
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
      filters_basic: z.string().default('registers=Rare;domains=Art'),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(WordlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
