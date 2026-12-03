import { os } from '@orpc/server'
import * as z from 'zod'

export const getIncidents = os
  .route({
    method: 'GET',
    path: '/incidents',
    tags: ['Incidents'],
    summary: 'Retrieve the number of incidents',
    description: 'Retrieve the number of incidents.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
