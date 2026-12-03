import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getViewsOpen = os
  .route({
    method: 'GET',
    path: '/views.open',
    tags: ['views'],
    description: 'Open a view for a user.',
    successDescription: 'Typical success response includes the opened view payload.',
  })
  .input(type({ trigger_id: type('string'), view: type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
