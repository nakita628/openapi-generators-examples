import { os } from '@orpc/server'
import * as z from 'zod'
import { UtilityLabelsSchema } from '../components'

export const getGrammaticalFeaturesSourceLanguage = os
  .route({
    method: 'GET',
    path: '/grammaticalFeatures/{source_language}',
    tags: ['Utility'],
    summary: 'Lists available grammatical features in a dataset',
    description:
      'Returns a list of the available [grammatical features](documentation/glossary?term=grammaticalfeatures) for a given language dataset.\n',
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      source_language: z.enum([
        'en',
        'es',
        'lv',
        'nso',
        'zu',
        'ms',
        'tn',
        'ur',
        'hi',
        'sw',
        'de',
        'pt',
        'ta',
        'gu',
      ]),
    }),
  )
  .output(UtilityLabelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
