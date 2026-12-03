import { os } from '@orpc/server'
import * as v from 'valibot'
import { EditSchema, QueuedResponseSchema, RenderResponseSchema } from '../components'

export const postRender = os
  .route({
    method: 'POST',
    path: '/render',
    tags: ['Edit'],
    summary: 'Render Asset',
    description: 'Queue and render the contents of a timeline as a video, image or audio file.',
    successStatus: 201,
    successDescription: 'The queued render details',
  })
  .input(EditSchema)
  .output(QueuedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRenderId = os
  .route({
    method: 'GET',
    path: '/render/{id}',
    tags: ['Edit'],
    summary: 'Get Render Status',
    description:
      'Get the rendering status, temporary asset url and details of a render by ID.\n\n**base URL:** https://api.shotstack.io/{version}',
    successDescription: 'The render status details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      ),
    }),
  )
  .output(RenderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
