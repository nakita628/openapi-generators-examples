import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getViewsPublish = os
  .route({
    method: 'GET',
    path: '/views.publish',
    tags: ['views'],
    description: 'Publish a static view for a User.',
    successDescription: 'Typical success response includes the published view payload.',
  })
  .input(v.object({ user_id: v.string(), view: v.string(), hash: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
