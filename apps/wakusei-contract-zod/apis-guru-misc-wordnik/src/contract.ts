import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        word: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(200)
          .exactOptional(),
        partOfSpeech: z
          .enum([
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
          ])
          .exactOptional(),
        includeRelated: z.string().default('false').exactOptional(),
        sourceDictionaries: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.union([
              z.literal('all'),
              z.literal('ahd-5'),
              z.literal('century'),
              z.literal('wiktionary'),
              z.literal('webster'),
              z.literal('wordnet'),
            ]),
          )
          .exactOptional(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        includeTags: z.enum(['false', 'true']).default('false').exactOptional(),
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
    .input(
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
      }),
    ),
  getWordJsonWordExamples: oc
    .route({
      method: 'GET',
      path: '/word.json/{word}/examples',
      tags: ['word'],
      summary: 'Returns examples for a word',
      successDescription: 'No response was specified',
    })
    .input(
      z.object({
        word: z.string(),
        includeDuplicates: z.enum(['false', 'true']).default('false').exactOptional(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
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
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        startYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1800)
          .exactOptional(),
        endYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(2012)
          .exactOptional(),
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
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        sourceDictionary: z
          .enum(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        word: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        wlmi: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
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
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        sourceDictionary: z
          .enum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        typeFormat: z.enum(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        relationshipTypes: z
          .enum([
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
          ])
          .exactOptional(),
        limitPerRelationshipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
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
    .input(z.object({ word: z.string() })),
  getWordJsonWordTopExample: oc
    .route({
      method: 'GET',
      path: '/word.json/{word}/topExample',
      tags: ['word'],
      summary: 'Returns a top example for a word',
      successDescription: 'No response was specified',
    })
    .input(
      z.object({
        word: z.string(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
      }),
    ),
  getWordsJsonRandomWord: oc
    .route({
      method: 'GET',
      path: '/words.json/randomWord',
      tags: ['words'],
      summary: 'Returns a single random WordObject',
      successDescription: 'No response was specified',
    })
    .input(
      z.object({
        hasDictionaryDef: z.string().default('true').exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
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
      z.object({
        hasDictionaryDef: z.string().default('true').exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        sortBy: z.enum(['alpha', 'count']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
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
      z.object({
        query: z.string(),
        findSenseForWord: z.string().exactOptional(),
        includeSourceDictionaries: z
          .enum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        excludeSourceDictionaries: z
          .enum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        maxCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        expandTerms: z.string().exactOptional(),
        includeTags: z.enum(['false', 'true']).default('false').exactOptional(),
        sortBy: z.enum(['alpha', 'count']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        skip: z.string().default('0').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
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
      z.object({
        query: z.string(),
        allowRegex: z.string().default('false').exactOptional(),
        caseSensitive: z.string().default('true').exactOptional(),
        includePartOfSpeech: z.string().exactOptional(),
        excludePartOfSpeech: z.string().exactOptional(),
        minCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        maxCorpusCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxDictionaryCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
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
    .input(z.object({ date: z.string().exactOptional() })),
}
