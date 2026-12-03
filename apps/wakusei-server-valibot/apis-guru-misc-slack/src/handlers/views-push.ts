import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getViewsPush = os
  .route({
    method: 'GET',
    path: '/views.push',
    tags: ['views'],
    description: 'Push a view onto the stack of a root view.',
    successDescription: 'Typical success response includes the pushed view payload.',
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
