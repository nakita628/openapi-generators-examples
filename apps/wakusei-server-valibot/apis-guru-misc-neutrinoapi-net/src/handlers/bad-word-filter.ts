import { os } from '@orpc/server'
import { BadWordFilterResponseSchema } from '../components'

export const postBadWordFilter = os
  .route({
    method: 'POST',
    path: '/bad-word-filter',
    tags: ['Data Tools'],
    summary: 'Bad Word Filter',
    description: 'Detect bad words, swear words and profanity in a given text',
  })
  .output(BadWordFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
