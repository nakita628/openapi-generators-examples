import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getCallsInfo = os
  .route({
    method: 'GET',
    path: '/calls.info',
    tags: ['calls'],
    description: 'Returns information about a Call.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
