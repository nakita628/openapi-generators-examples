import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWordJsonWordAudio = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/audio',
    tags: ['word'],
    summary: 'Fetches audio metadata for a word.',
    description:
      'The metadata includes a time-expiring fileUrl which allows reading the audio file directly from the API.  Currently only audio pronunciations from the American Heritage Dictionary in mp3 format are supported.',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      word: type('string'),
      'useCanonical?': type("'false' | 'true'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordDefinitions = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/definitions',
    tags: ['word'],
    summary: 'Return definitions for a word',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      word: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'partOfSpeech?': type.enumerated(
        'noun',
        'adjective',
        'verb',
        'adverb',
        'interjection',
        'pronoun',
        'preposition',
        'abbreviation',
        'affix',
        'article',
        'auxiliary-verb',
        'conjunction',
        'definite-article',
        'family-name',
        'given-name',
        'idiom',
        'imperative',
        'noun-plural',
        'noun-posessive',
        'past-participle',
        'phrasal-prefix',
        'proper-noun',
        'proper-noun-plural',
        'proper-noun-posessive',
        'suffix',
        'verb-intransitive',
        'verb-transitive',
      ),
      'includeRelated?': type('string'),
      'sourceDictionaries?': type('unknown')
        .pipe((data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        })
        .to("'all' | 'ahd-5' | 'century' | 'wiktionary' | 'webster' | 'wordnet'"),
      'useCanonical?': type("'false' | 'true'"),
      'includeTags?': type("'false' | 'true'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordEtymologies = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/etymologies',
    tags: ['word'],
    summary: 'Fetches etymology data',
    successDescription: 'No response was specified',
  })
  .input(type({ word: type('string'), 'useCanonical?': type("'false' | 'true'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordExamples = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/examples',
    tags: ['word'],
    summary: 'Returns examples for a word',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      word: type('string'),
      'includeDuplicates?': type("'false' | 'true'"),
      'useCanonical?': type("'false' | 'true'"),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordFrequency = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/frequency',
    tags: ['word'],
    summary: 'Returns word usage over time',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      word: type('string'),
      'useCanonical?': type("'false' | 'true'"),
      'startYear?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'endYear?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordHyphenation = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/hyphenation',
    tags: ['word'],
    summary: 'Returns syllable information for a word',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      word: type('string'),
      'useCanonical?': type("'false' | 'true'"),
      'sourceDictionary?': type("'ahd-5' | 'century' | 'wiktionary' | 'webster' | 'wordnet'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordPhrases = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/phrases',
    tags: ['word'],
    summary: 'Fetches bi-gram phrases for a word',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      word: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'wlmi?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'useCanonical?': type("'false' | 'true'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordPronunciations = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/pronunciations',
    tags: ['word'],
    summary: 'Returns text pronunciations for a given word',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      word: type('string'),
      'useCanonical?': type("'false' | 'true'"),
      'sourceDictionary?': type(
        "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
      ),
      'typeFormat?': type("'ahd-5' | 'arpabet' | 'gcide-diacritical' | 'IPA'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordRelatedWords = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/relatedWords',
    tags: ['word'],
    summary: 'Given a word as a string, returns relationships from the Word Graph',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      word: type('string'),
      'useCanonical?': type("'false' | 'true'"),
      'relationshipTypes?': type.enumerated(
        'synonym',
        'antonym',
        'variant',
        'equivalent',
        'cross-reference',
        'related-word',
        'rhyme',
        'form',
        'etymologically-related-term',
        'hypernym',
        'hyponym',
        'inflected-form',
        'primary',
        'same-context',
        'verb-form',
        'verb-stem',
        'has_topic',
      ),
      'limitPerRelationshipType?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordScrabbleScore = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/scrabbleScore',
    tags: ['word'],
    summary: 'Returns the Scrabble score for a word',
    successDescription: 'No response was specified',
  })
  .input(type({ word: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWordJsonWordTopExample = os
  .route({
    method: 'GET',
    path: '/word.json/{word}/topExample',
    tags: ['word'],
    summary: 'Returns a top example for a word',
    successDescription: 'No response was specified',
  })
  .input(type({ word: type('string'), 'useCanonical?': type("'false' | 'true'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
