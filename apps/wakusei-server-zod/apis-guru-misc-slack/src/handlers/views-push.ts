import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getViewsPush = os
  .route({
    method: 'GET',
    path: '/views.push',
    tags: ['views'],
    description: 'Push a view onto the stack of a root view.',
    successDescription: 'Typical success response includes the pushed view payload.',
  })
  .input(z.object({ trigger_id: z.string(), view: z.string() }))
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
