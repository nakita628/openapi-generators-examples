import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSvgconvert = os
  .route({
    method: 'POST',
    path: '/svgconvert',
    summary: 'converts pptx file to svg image',
    successDescription: 'Url of svg file',
  })
  .output(v.partial(v.object({ blob_name: v.string(), blob_url: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
