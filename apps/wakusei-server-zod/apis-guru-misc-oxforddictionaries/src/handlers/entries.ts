import { os } from '@orpc/server'
import * as z from 'zod'
import { RetrieveEntrySchema, SentencesResultsSchema, ThesaurusSchema } from '../components'

export const getEntriesSourceLanguageWordIdSentences = os
  .route({
    method: 'GET',
    path: '/entries/{source_language}/{word_id}/sentences',
    tags: ['The Sentence Dictionary'],
    summary: 'Retrieve corpus sentences for a given word',
    description:
      '\nUse this to retrieve sentences extracted from  corpora which show how a word is used in the language. This is available for English and Spanish. For English, the sentences are linked to the correct [sense](documentation/glossary?term=sense) of the word in the dictionary. In Spanish, they are linked at the [headword](documentation/glossary?term=headword) level.\n  <div id="sentences"></div>\n',
    successDescription: 'Successful response.',
  })
  .input(z.object({ source_language: z.enum(['en', 'es']), word_id: z.string().default('ace') }))
  .output(SentencesResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntriesSourceLangWordId = os
  .route({
    method: 'GET',
    path: '/entries/{source_lang}/{word_id}',
    tags: ['Dictionary entries'],
    summary: 'Retrieve dictionary information for a given word',
    description:
      "\nUse this to retrieve definitions, [pronunciations](documentation/glossary?term=pronunciation), example sentences, [grammatical information](documentation/glossary?term=grammaticalfeatures) and [word origins](documentation/glossary?term=etymology). It only works for dictionary [headwords](documentation/glossary?term=headword), so you may need to use the [Lemmatron](documentation/glossary?term=lemma) first if your input is likely to be an [inflected](documentation/glossary?term=inflection) form (e.g., 'swimming'). This would return the linked [headword](documentation/glossary?term=headword) (e.g., 'swim') which you can then use in the Entries endpoint. Unless specified using a region filter, the default lookup will be the Oxford Dictionary of English (GB). \n  <div id=\"dictionary_entries\"></div>\n",
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      source_lang: z.enum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
      word_id: z.string().default('ace'),
    }),
  )
  .output(RetrieveEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntriesSourceLangWordIdAntonyms = os
  .route({
    method: 'GET',
    path: '/entries/{source_lang}/{word_id}/antonyms',
    tags: ['Thesaurus'],
    summary: 'Retrieve words that mean the opposite',
    description:
      '\nRetrieve words that are opposite in meaning to the input word ([antonym](documentation/glossary?term=thesaurus)).\n\n  <div id="antonyms"></div>\n',
    successDescription: 'Successful response.',
  })
  .input(z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }))
  .output(ThesaurusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntriesSourceLangWordIdRegionsRegion = os
  .route({
    method: 'GET',
    path: '/entries/{source_lang}/{word_id}/regions={region}',
    tags: ['Dictionary entries'],
    summary: 'Specify GB or US dictionary for English entry search',
    description:
      '\nUSe this filter to restrict the lookup to either our Oxford Dictionary of English (GB) or New Oxford American Dictionary (US).\n',
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      source_lang: z.literal('en'),
      word_id: z.string().default('ace'),
      region: z.enum(['gb', 'us']),
    }),
  )
  .output(RetrieveEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntriesSourceLangWordIdSynonyms = os
  .route({
    method: 'GET',
    path: '/entries/{source_lang}/{word_id}/synonyms',
    tags: ['Thesaurus'],
    summary: 'Retrieve words that are similar',
    description:
      '\nUse this to retrieve words that are similar in meaning to the input word ([synonym](documentation/glossary?term=synonym)).\n\n  <div id="synonyms"></div>\n',
    successDescription: 'Successful response.',
  })
  .input(z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }))
  .output(ThesaurusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntriesSourceLangWordIdSynonymsAntonyms = os
  .route({
    method: 'GET',
    path: '/entries/{source_lang}/{word_id}/synonyms;antonyms',
    tags: ['Thesaurus'],
    summary: 'Retrieve synonyms and antonyms for a given word',
    description:
      '\nRetrieve available [synonyms](documentation/glossary?term=thesaurus) and [antonyms](documentation/glossary?term=thesaurus) for a given word and language. \n\n  <div id="synonyms_and_antonyms"></div>\n',
    successDescription: 'Successful response.',
  })
  .input(z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }))
  .output(ThesaurusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntriesSourceLangWordIdFilters = os
  .route({
    method: 'GET',
    path: '/entries/{source_lang}/{word_id}/{filters}',
    tags: ['Dictionary entries'],
    summary: 'Apply filters to response',
    description:
      "\nUse filters to limit the [entry](documentation/glossary?term=entry) information that is returned. For example, you may only require definitions and not everything else, or just [pronunciations](documentation/glossary?term=pronunciation). The full list of filters can be retrieved from the filters Utility endpoint. You can also specify values within the filter using '='. For example 'grammaticalFeatures=singular'. Filters can also be combined using a semicolon.\n\n  <div id=\"dictionary_entries_filters\"></div>\n",
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      source_lang: z.enum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
      word_id: z.string().default('ace'),
      filters: z.preprocess((val) => {
        if (typeof val !== 'string') return val
        const text = val
        return text === '' ? [] : text.split(',')
      }, z.string().default('grammaticalFeatures=singular,past;lexicalCategory=noun')),
    }),
  )
  .output(RetrieveEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguage = os
  .route({
    method: 'GET',
    path: '/entries/{source_translation_language}/{word_id}/translations={target_translation_language}',
    tags: ['Translation'],
    summary: 'Retrieve translation for a given word',
    description:
      '\nUse this to return translations for a given word. In the event that a word in the dataset does not have a direct translation, the response will be a [definition](documentation/glossary?term=entry) in the target language.\n\n  <div id="translation"></div>\n',
    successDescription:
      "Successful response. In case word doesn't have a direct translation a response would be definitions.",
  })
  .input(
    z.object({
      source_translation_language: z.enum([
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
      word_id: z.string().default('change'),
      target_translation_language: z.enum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
    }),
  )
  .output(RetrieveEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
