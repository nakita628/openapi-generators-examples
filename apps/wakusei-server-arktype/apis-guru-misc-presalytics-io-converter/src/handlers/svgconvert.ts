import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSvgconvert = os
  .route({
    method: 'POST',
    path: '/svgconvert',
    summary: 'converts pptx file to svg image',
    successDescription: 'Url of svg file',
  })
  .output(type({ 'blob_name?': 'string', 'blob_url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
