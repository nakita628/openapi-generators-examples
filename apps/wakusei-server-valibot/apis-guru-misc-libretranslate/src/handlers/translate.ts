import { os } from '@orpc/server'

export const postTranslate = os
  .route({
    method: 'POST',
    path: '/translate',
    tags: ['translate'],
    summary: 'Translate text from a language to another',
    successDescription: 'Translated text',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
