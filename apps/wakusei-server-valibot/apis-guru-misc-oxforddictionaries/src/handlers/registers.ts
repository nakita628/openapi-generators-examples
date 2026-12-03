import { os } from '@orpc/server'
import * as v from 'valibot'
import { UtilityLabelsSchema } from '../components'

export const getRegistersSourceLanguage = os
  .route({
    method: 'GET',
    path: '/registers/{source_language}',
    tags: ['Utility'],
    summary: 'Lists available registers in a  monolingual dataset',
    description:
      'Returns a list of the available [registers](documentation/glossary?term=registers) for a given monolingual language dataset.\n',
    successDescription: 'Successful response.',
  })
  .input(
    v.object({
      source_language: v.picklist([
        'en',
        'es',
        'hi',
        'id',
        'lv',
        'ms',
        'sw',
        'ur',
        'de',
        'pt',
        'ta',
        'gu',
      ]),
    }),
  )
  .output(UtilityLabelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistersSourceRegisterLanguageTargetRegisterLanguage = os
  .route({
    method: 'GET',
    path: '/registers/{source_register_language}/{target_register_language}',
    tags: ['Utility'],
    summary: 'Lists available registers in a bilingual dataset',
    description:
      'Returns a list of the available [registers](documentation/glossary?term=registers) for a given bilingual language dataset.\n',
    successDescription: 'Successful response.',
  })
  .input(
    v.object({
      source_register_language: v.picklist(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
      target_register_language: v.picklist([
        'es',
        'en',
        'nso',
        'zu',
        'ms',
        'id',
        'tn',
        'ro',
        'de',
        'pt',
      ]),
    }),
  )
  .output(UtilityLabelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
