import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthCheck: t.procedure
    .output(
      z.object({
        allGood: z
          .boolean()
          .nullable()
          .meta({ description: '**indicator**: `true` signifies health' })
          .exactOptional(),
        capiOk: z
          .boolean()
          .nullable()
          .meta({ description: '**indicator**: `true` signifies health' })
          .exactOptional(),
        dbOk: z
          .boolean()
          .nullable()
          .meta({ description: '**indicator**: `true` signifies health' })
          .exactOptional(),
        memcachedOk: z
          .boolean()
          .nullable()
          .meta({ description: '**indicator**: `true` signifies health' })
          .exactOptional(),
        message: z
          .string()
          .nullable()
          .meta({
            description:
              '**natural-language description** of any issues regarding the health of the API',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
