import { os } from '@orpc/server'
import { RenderRequestSchema, RenderResponseSchema } from '../components'

export const postV1RenderSync = os
  .route({
    method: 'POST',
    path: '/v1/render/sync',
    summary: 'Render a URL as an image or video',
    successDescription: 'Successful operation',
  })
  .input(RenderRequestSchema)
  .output(RenderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
