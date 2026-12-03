import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ file_id: v.string() }))
  .output(PreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
