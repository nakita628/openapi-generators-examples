import { os } from '@orpc/server'
import * as z from 'zod'
import { LivePlayByPlaySchema } from '../components'

export const getLivePlays = os
  .route({
    method: 'GET',
    path: '/live/plays',
    tags: ['plays'],
    summary: 'Live metrics and PBP (Patreon only)',
    description: 'Get live metrics and PBP',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(LivePlayByPlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
