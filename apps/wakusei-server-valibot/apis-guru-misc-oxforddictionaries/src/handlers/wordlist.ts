import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
      filters_advanced: v.optional(v.string(), 'lexicalCategory=Noun;domains=sport'),
      exclude: v.optional(v.string()),
      exclude_senses: v.optional(v.string()),
      exclude_prime_senses: v.optional(v.string()),
      word_length: v.optional(v.optional(v.string(), '>5,<10')),
      prefix: v.optional(v.optional(v.string(), 'goal')),
      exact: v.optional(v.optional(v.union([v.literal('false'), v.literal('true')]), 'false')),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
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
    v.object({
      source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
      filters_basic: v.optional(v.string(), 'registers=Rare;domains=Art'),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(WordlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
