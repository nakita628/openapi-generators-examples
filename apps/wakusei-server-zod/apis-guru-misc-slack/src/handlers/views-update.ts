import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getViewsUpdate = os
  .route({
    method: 'GET',
    path: '/views.update',
    tags: ['views'],
    description: 'Update an existing view.',
    successDescription: 'Typical success response includes the updated view payload.',
  })
  .input(
    z.object({
      view_id: z.string().exactOptional(),
      external_id: z.string().exactOptional(),
      view: z.string().exactOptional(),
      hash: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
