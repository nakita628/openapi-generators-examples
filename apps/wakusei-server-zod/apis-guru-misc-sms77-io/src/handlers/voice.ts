import { os } from '@orpc/server'
import * as z from 'zod'

export const postVoice = os
  .route({ method: 'POST', path: '/voice', tags: ['voice'] })
  .input(
    z.object({
      to: z.string(),
      text: z.string().max(10000),
      xml: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .exactOptional(),
      from: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
