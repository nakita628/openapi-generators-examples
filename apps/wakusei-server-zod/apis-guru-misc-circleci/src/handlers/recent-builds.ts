import { os } from '@orpc/server'
import * as z from 'zod'
import { BuildsSchema } from '../components'

export const getRecentBuilds = os
  .route({
    method: 'GET',
    path: '/recent-builds',
    description: 'Build summary for each of the last 30 recent builds, ordered by build_num.\n',
    successDescription: 'Build summary for each of the last 30 recent builds',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(30)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(BuildsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
