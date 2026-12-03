import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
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
      v.object({
        word: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '200',
            ),
            v.metadata({ default: 200 }),
          ),
        ),
        partOfSpeech: v.optional(
          v.picklist([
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
          ]),
        ),
        includeRelated: v.optional(v.optional(v.string(), 'false')),
        sourceDictionaries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.union([
              v.literal('all'),
              v.literal('ahd-5'),
              v.literal('century'),
              v.literal('wiktionary'),
              v.literal('webster'),
              v.literal('wordnet'),
            ]),
          ),
        ),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
        includeTags: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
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
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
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
      v.object({
        word: v.string(),
        includeDuplicates: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
        skip: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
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
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
        startYear: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1800',
            ),
            v.metadata({ default: 1800 }),
          ),
        ),
        endYear: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '2012',
            ),
            v.metadata({ default: 2012 }),
          ),
        ),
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
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
        sourceDictionary: v.optional(
          v.picklist(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet']),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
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
      v.object({
        word: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
        wlmi: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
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
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
        sourceDictionary: v.optional(
          v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
        ),
        typeFormat: v.optional(v.picklist(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA'])),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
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
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
        relationshipTypes: v.optional(
          v.picklist([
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
          ]),
        ),
        limitPerRelationshipType: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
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
    .input(v.object({ word: v.string() })),
  getWordJsonWordTopExample: oc
    .route({
      method: 'GET',
      path: '/word.json/{word}/topExample',
      tags: ['word'],
      summary: 'Returns a top example for a word',
      successDescription: 'No response was specified',
    })
    .input(
      v.object({
        word: v.string(),
        useCanonical: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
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
      v.object({
        hasDictionaryDef: v.optional(v.optional(v.string(), 'true')),
        includePartOfSpeech: v.optional(v.string()),
        excludePartOfSpeech: v.optional(v.string()),
        minCorpusCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxCorpusCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        minDictionaryCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        maxDictionaryCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        minLength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
        maxLength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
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
      v.object({
        hasDictionaryDef: v.optional(v.optional(v.string(), 'true')),
        includePartOfSpeech: v.optional(v.string()),
        excludePartOfSpeech: v.optional(v.string()),
        minCorpusCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxCorpusCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        minDictionaryCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        maxDictionaryCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        minLength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
        maxLength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        sortBy: v.optional(v.picklist(['alpha', 'count'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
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
      v.object({
        query: v.string(),
        findSenseForWord: v.optional(v.string()),
        includeSourceDictionaries: v.optional(
          v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
        ),
        excludeSourceDictionaries: v.optional(
          v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
        ),
        includePartOfSpeech: v.optional(v.string()),
        excludePartOfSpeech: v.optional(v.string()),
        minCorpusCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
        maxCorpusCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        minLength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        maxLength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        expandTerms: v.optional(v.string()),
        includeTags: v.optional(v.optional(v.picklist(['false', 'true']), 'false')),
        sortBy: v.optional(v.picklist(['alpha', 'count'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        skip: v.optional(v.optional(v.string(), '0')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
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
      v.object({
        query: v.string(),
        allowRegex: v.optional(v.optional(v.string(), 'false')),
        caseSensitive: v.optional(v.optional(v.string(), 'true')),
        includePartOfSpeech: v.optional(v.string()),
        excludePartOfSpeech: v.optional(v.string()),
        minCorpusCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
        maxCorpusCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        minDictionaryCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        maxDictionaryCount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        minLength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        maxLength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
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
    .input(v.object({ date: v.optional(v.string()) })),
}
