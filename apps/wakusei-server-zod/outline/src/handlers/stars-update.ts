import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, StarSchema } from '../components'

export const postStarsUpdate = os
  .route({
    method: 'POST',
    path: '/stars.update',
    tags: ['Stars'],
    summary: 'Update a stars order in the sidebar',
    description:
      'Update the position of a starred document in the sidebar. The index parameter determines the display order relative to other starred documents.',
  })
  .input(z.object({ id: z.uuid(), index: z.string() }))
  .output(
    z.object({ data: StarSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
