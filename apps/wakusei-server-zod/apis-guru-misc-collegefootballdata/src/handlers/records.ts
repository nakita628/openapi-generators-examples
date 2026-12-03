import { os } from '@orpc/server'
import * as z from 'zod'
import { TeamRecordSchema } from '../components'

export const getRecords = os
  .route({
    method: 'GET',
    path: '/records',
    tags: ['games'],
    summary: 'Team records',
    description: 'Get team records by year',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  )
  .output(z.array(TeamRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
