import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      view_id: v.optional(v.string()),
      external_id: v.optional(v.string()),
      view: v.optional(v.string()),
      hash: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
