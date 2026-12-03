import { oc } from '@orpc/contract'
import { RenderRequestSchema, RenderResponseSchema } from './components'

export const contract = {
  postV1RenderSync: oc
    .route({
      method: 'POST',
      path: '/v1/render/sync',
      summary: 'Render a URL as an image or video',
      successDescription: 'Successful operation',
    })
    .input(RenderRequestSchema)
    .output(RenderResponseSchema),
}
