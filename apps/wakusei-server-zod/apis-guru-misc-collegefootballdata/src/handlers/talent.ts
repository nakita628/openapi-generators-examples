import { os } from '@orpc/server'
import * as z from 'zod'
import { TeamTalentSchema } from '../components'

export const getTalent = os
  .route({
    method: 'GET',
    path: '/talent',
    tags: ['teams'],
    summary: 'Team talent composite rankings',
    description: 'Team talent composite',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2015),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TeamTalentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
