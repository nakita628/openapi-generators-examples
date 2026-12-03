import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getWordJsonWordAudio: oc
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
    ),
  getWordJsonWordDefinitions: oc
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
    ),
  getWordJsonWordEtymologies: oc
    .route({
      method: 'GET',
      path: '/word.json/{word}/etymologies',
      tags: ['word'],
      summary: 'Fetches etymology data',
      successDescription: 'No response was specified',
    })
    .input(type({ word: type('string'), 'useCanonical?': type("'false' | 'true'") })),
  getWordJsonWordExamples: oc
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
    ),
  getWordJsonWordFrequency: oc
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
    ),
  getWordJsonWordHyphenation: oc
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
    ),
  getWordJsonWordPhrases: oc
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
    ),
  getWordJsonWordPronunciations: oc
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
    ),
  getWordJsonWordRelatedWords: oc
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
    ),
  getWordJsonWordScrabbleScore: oc
    .route({
      method: 'GET',
      path: '/word.json/{word}/scrabbleScore',
      tags: ['word'],
      summary: 'Returns the Scrabble score for a word',
      successDescription: 'No response was specified',
    })
    .input(type({ word: type('string') })),
  getWordJsonWordTopExample: oc
    .route({
      method: 'GET',
      path: '/word.json/{word}/topExample',
      tags: ['word'],
      summary: 'Returns a top example for a word',
      successDescription: 'No response was specified',
    })
    .input(type({ word: type('string'), 'useCanonical?': type("'false' | 'true'") })),
  getWordsJsonRandomWord: oc
    .route({
      method: 'GET',
      path: '/words.json/randomWord',
      tags: ['words'],
      summary: 'Returns a single random WordObject',
      successDescription: 'No response was specified',
    })
    .input(
      type({
        'hasDictionaryDef?': type('string'),
        'includePartOfSpeech?': type('string'),
        'excludePartOfSpeech?': type('string'),
        'minCorpusCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxCorpusCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minDictionaryCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxDictionaryCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getWordsJsonRandomWords: oc
    .route({
      method: 'GET',
      path: '/words.json/randomWords',
      tags: ['words'],
      summary: 'Returns an array of random WordObjects',
      successDescription: 'No response was specified',
    })
    .input(
      type({
        'hasDictionaryDef?': type('string'),
        'includePartOfSpeech?': type('string'),
        'excludePartOfSpeech?': type('string'),
        'minCorpusCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxCorpusCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minDictionaryCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxDictionaryCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortBy?': type("'alpha' | 'count'"),
        'sortOrder?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getWordsJsonReverseDictionary: oc
    .route({
      method: 'GET',
      path: '/words.json/reverseDictionary',
      tags: ['words'],
      summary: 'Reverse dictionary search',
      successDescription: 'No response was specified',
    })
    .input(
      type({
        query: type('string'),
        'findSenseForWord?': type('string'),
        'includeSourceDictionaries?': type(
          "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
        ),
        'excludeSourceDictionaries?': type(
          "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
        ),
        'includePartOfSpeech?': type('string'),
        'excludePartOfSpeech?': type('string'),
        'minCorpusCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxCorpusCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'expandTerms?': type('string'),
        'includeTags?': type("'false' | 'true'"),
        'sortBy?': type("'alpha' | 'count'"),
        'sortOrder?': type("'asc' | 'desc'"),
        'skip?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getWordsJsonSearchQuery: oc
    .route({
      method: 'GET',
      path: '/words.json/search/{query}',
      tags: ['words'],
      summary: 'Searches words',
      successDescription: 'No response was specified',
    })
    .input(
      type({
        query: type('string'),
        'allowRegex?': type('string'),
        'caseSensitive?': type('string'),
        'includePartOfSpeech?': type('string'),
        'excludePartOfSpeech?': type('string'),
        'minCorpusCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxCorpusCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minDictionaryCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxDictionaryCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    ),
  getWordsJsonWordOfTheDay: oc
    .route({
      method: 'GET',
      path: '/words.json/wordOfTheDay',
      tags: ['words'],
      summary: 'Returns a specific WordOfTheDay',
      successDescription: 'No response was specified',
    })
    .input(type({ 'date?': type('string') })),
}
