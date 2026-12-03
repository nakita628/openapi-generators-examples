import { os } from '@orpc/server'
import * as v from 'valibot'
import { UtilityLabelsSchema } from '../components'

export const getDomainsSourceDomainsLanguageTargetDomainsLanguage = os
  .route({
    method: 'GET',
    path: '/domains/{source_domains_language}/{target_domains_language}',
    tags: ['Utility'],
    summary: 'Lists available domains in a bilingual dataset',
    description:
      'Returns a list of the available [domains](documentation/glossary?term=domain) for a given bilingual language dataset.\n',
    successDescription: 'Successful response.',
  })
  .input(
    v.object({
      source_domains_language: v.picklist(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
      target_domains_language: v.picklist(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
    }),
  )
  .output(UtilityLabelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsSourceLanguage = os
  .route({
    method: 'GET',
    path: '/domains/{source_language}',
    tags: ['Utility'],
    summary: 'Lists available domains in a monolingual dataset',
    description:
      'Returns a list of the available [domains](documentation/glossary?term=domain) for a given monolingual language dataset.\n',
    successDescription: 'Successful response.',
  })
  .input(
    v.object({
      source_language: v.picklist([
        'en',
        'es',
        'nso',
        'zu',
        'hi',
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
