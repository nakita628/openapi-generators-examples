import { os } from '@orpc/server'
import * as z from 'zod'

export const getHackathonsComingJson = os
  .route({
    method: 'GET',
    path: '/hackathons/coming.json',
    tags: ['hackathons'],
    summary: 'Return a list of coming hackathons',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHackathonsIdJson = os
  .route({
    method: 'GET',
    path: '/hackathons/{id}.json',
    tags: ['hackathons'],
    summary: 'Return the detail of a given hackathon',
    successDescription: 'No response was specified',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
