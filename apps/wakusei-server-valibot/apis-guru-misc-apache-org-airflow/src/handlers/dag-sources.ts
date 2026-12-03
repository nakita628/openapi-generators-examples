import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDagSourcesFileToken = os
  .route({
    method: 'GET',
    path: '/dagSources/{file_token}',
    tags: ['DAG'],
    summary: 'Get a source code',
    description: 'Get a source code using file token.\n',
    successDescription: 'Success.',
  })
  .input(v.object({ file_token: v.string() }))
  .output(v.partial(v.object({ content: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
