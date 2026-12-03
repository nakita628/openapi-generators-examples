import { os } from '@orpc/server'
import * as z from 'zod'
import { ConnzResponseSchema } from '../components'

export const getConnz = os
  .route({
    method: 'GET',
    path: '/connz',
    tags: ['Monitoring'],
    summary: 'Get Connection Information',
    description: 'Get detailed information about connections',
    successDescription: 'Connection information',
  })
  .input(
    z.object({
      sort: z
        .enum(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes'])
        .default('in_msgs')
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      uid: z.string().exactOptional(),
      node_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(ConnzResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
