import { os } from '@orpc/server'
import * as z from 'zod'
import { PreviewResponseSchema } from '../components'

export const getPreviewsFileId = os
  .route({
    method: 'GET',
    path: '/previews/{file_id}/',
    tags: ['previews'],
    summary: 'Get preview image of uploaded file',
    description:
      'This GET-Method returns the URL where the preview image of uploaded file can downloaded from.',
  })
  .input(z.object({ file_id: z.string() }))
  .output(PreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
