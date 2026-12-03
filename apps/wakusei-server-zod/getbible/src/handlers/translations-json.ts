import { os } from '@orpc/server'
import { TranslationIndexSchema } from '../components'

export const getTranslationsJson = os
  .route({
    method: 'GET',
    path: '/translations.json',
    tags: ['translations'],
    summary: 'Index of the translations',
    description:
      'Every translation in the tree with its details and checksum, keyed by abbreviation.',
    successDescription: 'Index of the translations',
  })
  .output(TranslationIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
