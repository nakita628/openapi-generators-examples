import { os } from '@orpc/server'
import { TestingTokenSchema } from '../components'

export const postTestingTokens = os
  .route({
    method: 'POST',
    path: '/testing_tokens',
    tags: ['Testing Tokens'],
    summary: 'Retrieve a new testing token',
    description: 'Retrieve a new testing token.',
    successDescription: 'A Testing Token',
  })
  .output(TestingTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
