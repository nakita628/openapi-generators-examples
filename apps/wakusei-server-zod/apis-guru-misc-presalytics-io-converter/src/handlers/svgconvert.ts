import { os } from '@orpc/server'
import * as z from 'zod'

export const postSvgconvert = os
  .route({
    method: 'POST',
    path: '/svgconvert',
    summary: 'converts pptx file to svg image',
    successDescription: 'Url of svg file',
  })
  .output(z.object({ blob_name: z.string().exactOptional(), blob_url: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
