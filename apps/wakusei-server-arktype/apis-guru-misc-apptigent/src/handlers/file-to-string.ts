import { os } from '@orpc/server'
import { OutputStringSchema } from '../components'

export const postFileToString = os
  .route({
    method: 'POST',
    path: '/FileToString',
    tags: ['Files'],
    summary: 'Files - File to string',
    description: 'Convert a file to a Base64 string',
  })
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
