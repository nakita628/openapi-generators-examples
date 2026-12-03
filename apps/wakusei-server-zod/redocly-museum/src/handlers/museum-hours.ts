import { os } from '@orpc/server'
import * as z from 'zod'
import { MuseumHoursSchema } from '../components'

export const getMuseumHours = os
  .route({
    method: 'GET',
    path: '/museum-hours',
    tags: ['Operations'],
    summary: 'Get museum hours',
    description: 'Get upcoming museum operating hours.',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      startDate: z.iso
        .date()
        .meta({ examples: ['2023-02-23'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(30),
        )
        .default(10)
        .meta({ examples: [15] })
        .exactOptional(),
    }),
  )
  .output(MuseumHoursSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
