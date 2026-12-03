import { os } from '@orpc/server'

export const postTranslateFile = os
  .route({
    method: 'POST',
    path: '/translate_file',
    tags: ['translate'],
    summary: 'Translate file from a language to another',
    successDescription: 'Translated file',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
