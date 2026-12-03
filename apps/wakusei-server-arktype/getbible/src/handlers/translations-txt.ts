import { os } from '@orpc/server'

export const getTranslationsTxt = os
  .route({
    method: 'GET',
    path: '/translations.txt',
    tags: ['translations'],
    summary: 'Index of the translations as text',
    description:
      'Every translation in the tree, one per line, with the columns: #, language, translation, abbreviation, direction, filename, sha.',
    successDescription: 'Index of the translations as text',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
