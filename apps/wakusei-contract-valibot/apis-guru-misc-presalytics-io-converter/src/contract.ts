import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postSvgconvert: oc
    .route({
      method: 'POST',
      path: '/svgconvert',
      summary: 'converts pptx file to svg image',
      successDescription: 'Url of svg file',
    })
    .output(v.partial(v.object({ blob_name: v.string(), blob_url: v.string() }))),
}
