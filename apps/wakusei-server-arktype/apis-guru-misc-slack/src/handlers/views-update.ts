import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'view_id?': type('string'),
      'external_id?': type('string'),
      'view?': type('string'),
      'hash?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
