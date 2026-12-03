import { os } from '@orpc/server'
import * as z from 'zod'
import { NodeListStubSchema } from '../components'

export const getNodes = os
  .route({ method: 'GET', path: '/nodes', tags: ['Nodes'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      resources: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(NodeListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
