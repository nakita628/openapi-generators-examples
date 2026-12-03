import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
      q: v.optional(v.optional(v.string(), 'eye')),
      prefix: v.optional(v.optional(v.union([v.literal('false'), v.literal('true')]), 'false')),
      regions: v.optional(v.string()),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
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
    v.object({
      source_search_language: v.picklist([
        'en',
        'es',
        'nso',
        'zu',
        'ms',
        'id',
        'tn',
        'ur',
        'de',
        'pt',
      ]),
      target_search_language: v.picklist(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
      q: v.optional(v.optional(v.string(), 'eye')),
      prefix: v.optional(v.optional(v.union([v.literal('false'), v.literal('true')]), 'false')),
      regions: v.optional(v.string()),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(WordlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
