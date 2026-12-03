import { os } from '@orpc/server'
import { FileResponseSchema } from '../components'

export const postUploads = os
  .route({
    method: 'POST',
    path: '/uploads/',
    tags: ['uploads'],
    summary: 'Upload a new image',
    description: 'This POST-Method uploads a new file on the server.',
    successStatus: 201,
  })
  .output(FileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
