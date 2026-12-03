import { os } from '@orpc/server'
import { CreateTestCardRangesRequestSchema, CreateTestCardRangesResultSchema } from '../components'

export const postCreateTestCardRanges = os
  .route({
    method: 'POST',
    path: '/createTestCardRanges',
    tags: ['General'],
    summary: 'Creates one or more test card ranges.',
    description: 'Creates one or more test card ranges.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CreateTestCardRangesRequestSchema)
  .output(CreateTestCardRangesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
