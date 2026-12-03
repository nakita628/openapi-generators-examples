import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getHypernyms: oc
    .route({
      method: 'GET',
      path: '/hypernyms',
      tags: ['Language Model Direct Access'],
      summary: 'List hypernyms',
      description:
        'Lists all hypernyms related to a family. A hypernym is a parent concent. E.g. "vehicle" is a hypernym of "truck".',
      successDescription: 'Hypernyms of Darth Vader',
    })
    .input(type({ 'family?': type('string'), 'maxLevel?': type('string') }))
    .output(type(type('number | string').array()).array()),
  getHyponyms: oc
    .route({
      method: 'GET',
      path: '/hyponyms',
      tags: ['Language Model Direct Access'],
      summary: 'List hyponyms',
      description:
        'Lists all hyponyms related to a family. A hyponym is a child concent. E.g. "truck" is a hypernym of "vehicle".',
      successDescription: 'response',
    })
    .input(type({ 'family?': type('string'), 'maxLevel?': type('string') })),
  getInflections: oc
    .route({
      method: 'GET',
      path: '/inflections',
      tags: ['Language Model Direct Access'],
      summary: 'List inflected forms',
      description: 'List inflected forms',
      successDescription: 'Inflected forms of "United States" in Russian',
    })
    .input(
      type({ 'language?': type('string'), 'lexeme?': type('string'), 'family?': type('string') }),
    )
    .output(
      type(
        type({
          'features?': type(type({ 'index?': 'number', 'value?': 'string' })).array(),
          'isLemma?': 'boolean',
          'text?': 'string',
        }),
      ).array(),
    ),
  getLmFamily: oc
    .route({
      method: 'GET',
      path: '/lm/family',
      tags: ['Language Model Direct Access'],
      summary: 'Get family details',
      description: 'Fetches and outputs metadata for a family from the Tisane language models.',
      successDescription: "Details of the family for 'plot twist'",
    })
    .input(type({ 'id?': type('string') }))
    .output(
      type({
        'definition?': 'string',
        'description?': 'string',
        'hypernyms?': 'number[][]',
        'permId?': 'string',
        'requestId?': 'string',
        'wikidata?': 'string',
        'wordnet30?': 'string',
      }),
    ),
  getSenses: oc
    .route({
      method: 'GET',
      path: '/senses',
      tags: ['Language Model Direct Access'],
      summary: 'List word senses',
      description: 'Fetches and outputs all senses related to a word.',
      successDescription: 'Interpretations of "couscous"',
    })
    .input(type({ 'language?': type('string'), 'word?': type('string') }))
    .output(
      type(
        type({
          'families?': type(
            type({ 'Key?': 'number', 'Value?': type({}), 'definition?': 'string' }),
          ).array(),
          'features?': type(
            type({ 'index?': 'number', 'type?': 'string', 'value?': 'string' }),
          ).array(),
          'frequency?': 'number',
          'isLemma?': 'boolean',
          'legacyMapId?': 'number',
          'lemma?': 'string',
          'lexemeId?': 'number',
        }),
      ).array(),
    ),
  getValues: oc
    .route({
      method: 'GET',
      path: '/values',
      tags: ['Language Model Direct Access'],
      summary: 'List feature values',
      description:
        'Lists feature values for a particular category of features. This allows obtaining all the values such as entity types, subtypes, abuse types and tags, and more.\n\nReturns the values as a JSON array of strings.',
      successDescription: 'List entity subtypes',
    })
    .input(
      type({
        'language?': type('string'),
        'type?': type('string'),
        'description?': type('string'),
      }),
    )
    .output(type('string[]')),
}
