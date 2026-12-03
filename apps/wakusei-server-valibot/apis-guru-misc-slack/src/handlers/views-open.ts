import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getViewsOpen = os
  .route({
    method: 'GET',
    path: '/views.open',
    tags: ['views'],
    description: 'Open a view for a user.',
    successDescription: 'Typical success response includes the opened view payload.',
  })
  .input(v.object({ trigger_id: v.string(), view: v.string() }))
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
