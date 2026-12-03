import { os } from '@orpc/server'
import * as v from 'valibot'
import { UtilityLabelsSchema } from '../components'

export const getLexicalcategoriesLanguage = os
  .route({
    method: 'GET',
    path: '/lexicalcategories/{language}',
    tags: ['Utility'],
    summary: 'Lists available lexical categories in a dataset',
    description:
      'Returns a list of available [lexical categories](documentation/glossary?term=lexicalcategory) for a given language dataset.\n',
    successDescription: 'Successful response.',
  })
  .input(
    v.object({
      language: v.picklist([
        'es',
        'en',
        'lv',
        'nso',
        'zu',
        'ms',
        'id',
        'tn',
        'ur',
        'hi',
        'sw',
        'ro',
        'de',
        'pt',
        'ta',
        'gu',
      ]),
    }),
  )
  .output(UtilityLabelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
