import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchIMAddressResponseSchema, IMAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRoute: t.procedure
    .input(
      z.object({
        intranet: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .exactOptional(),
      }),
    )
    .output(IMAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRouteBatch: t.procedure
    .input(
      z.object({
        intranet: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .exactOptional(),
        body: z.array(z.string()).meta({ examples: [['user1', 'user2', 'user3']] }),
      }),
    )
    .output(z.array(BatchIMAddressResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
