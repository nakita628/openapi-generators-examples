import { os } from '@orpc/server'
import { TranslateRequestSchema, TranslateResponseSchema } from '../components'

export const postTranslate = os
  .route({
    method: 'POST',
    path: '/translate',
    tags: ['language'],
    description: 'Translates input text inot a given language.',
  })
  .input(TranslateRequestSchema)
  .output(TranslateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
