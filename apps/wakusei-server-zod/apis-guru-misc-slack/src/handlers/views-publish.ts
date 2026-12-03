import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getViewsPublish = os
  .route({
    method: 'GET',
    path: '/views.publish',
    tags: ['views'],
    description: 'Publish a static view for a User.',
    successDescription: 'Typical success response includes the published view payload.',
  })
  .input(z.object({ user_id: z.string(), view: z.string(), hash: z.string().exactOptional() }))
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
