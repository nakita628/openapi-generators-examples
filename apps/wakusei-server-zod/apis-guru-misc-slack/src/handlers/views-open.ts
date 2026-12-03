import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getViewsOpen = os
  .route({
    method: 'GET',
    path: '/views.open',
    tags: ['views'],
    description: 'Open a view for a user.',
    successDescription: 'Typical success response includes the opened view payload.',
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
