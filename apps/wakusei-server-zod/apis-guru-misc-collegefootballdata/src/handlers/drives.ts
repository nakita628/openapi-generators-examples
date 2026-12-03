import { os } from '@orpc/server'
import * as z from 'zod'
import { DriveSchema } from '../components'

export const getDrives = os
  .route({
    method: 'GET',
    path: '/drives',
    tags: ['drives'],
    summary: 'Drive data and results',
    description: 'Get game drives',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      seasonType: z.string().default('regular').exactOptional(),
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      ),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      offense: z.string().exactOptional(),
      defense: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      offenseConference: z.string().exactOptional(),
      defenseConference: z.string().exactOptional(),
      classification: z.string().exactOptional(),
    }),
  )
  .output(z.array(DriveSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
