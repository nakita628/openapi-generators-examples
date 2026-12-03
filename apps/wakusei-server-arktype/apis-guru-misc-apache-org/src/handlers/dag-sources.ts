import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDagSourcesFileToken = os
  .route({
    method: 'GET',
    path: '/dagSources/{file_token}',
    tags: ['DAG'],
    summary: 'Get a source code',
    description: 'Get a source code using file token.\n',
    successDescription: 'Success.',
  })
  .input(type({ file_token: type('string') }))
  .output(type({ 'content?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
