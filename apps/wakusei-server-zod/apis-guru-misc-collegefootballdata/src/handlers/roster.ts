import { os } from '@orpc/server'
import * as z from 'zod'
import { PlayerSchema } from '../components'

export const getRoster = os
  .route({
    method: 'GET',
    path: '/roster',
    tags: ['teams'],
    summary: 'Team rosters',
    description: 'Roster data',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      team: z.string().exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2009),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
