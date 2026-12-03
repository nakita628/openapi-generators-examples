import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postSvgconvert: oc
    .route({
      method: 'POST',
      path: '/svgconvert',
      summary: 'converts pptx file to svg image',
      successDescription: 'Url of svg file',
    })
    .output(type({ 'blob_name?': 'string', 'blob_url?': 'string' })),
}
