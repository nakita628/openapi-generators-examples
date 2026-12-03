import { os } from '@orpc/server'
import * as z from 'zod'

export const getDagSourcesFileToken = os
  .route({
    method: 'GET',
    path: '/dagSources/{file_token}',
    tags: ['DAG'],
    summary: 'Get a source code',
    description: 'Get a source code using file token.\n',
    successDescription: 'Success.',
  })
  .input(z.object({ file_token: z.string() }))
  .output(z.object({ content: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
