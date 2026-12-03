import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getViewsPublish = os
  .route({
    method: 'GET',
    path: '/views.publish',
    tags: ['views'],
    description: 'Publish a static view for a User.',
    successDescription: 'Typical success response includes the published view payload.',
  })
  .input(type({ user_id: type('string'), view: type('string'), 'hash?': type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
