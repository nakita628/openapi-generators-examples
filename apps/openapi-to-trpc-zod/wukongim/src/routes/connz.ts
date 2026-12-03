import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnzResponseSchema } from '../components'

const t = initTRPC.create()

export const connzRouter = t.router({
  getConnz: t.procedure
    .input(
      z.object({
        sort: z
          .enum(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes'])
          .default('in_msgs')
          .exactOptional(),
        offset: z.int().default(0).exactOptional(),
        limit: z.int().default(20).exactOptional(),
        uid: z.string().exactOptional(),
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(ConnzResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
