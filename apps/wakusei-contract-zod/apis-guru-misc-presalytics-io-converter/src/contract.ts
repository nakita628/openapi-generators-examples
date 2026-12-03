import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postSvgconvert: oc
    .route({
      method: 'POST',
      path: '/svgconvert',
      summary: 'converts pptx file to svg image',
      successDescription: 'Url of svg file',
    })
    .output(
      z.object({ blob_name: z.string().exactOptional(), blob_url: z.string().exactOptional() }),
    ),
}
