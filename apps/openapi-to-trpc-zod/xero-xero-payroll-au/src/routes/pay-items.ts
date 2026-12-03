import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PayItemSchema, PayItemsSchema } from '../components'

const t = initTRPC.create()

export const PayItemsRouter = t.router({
  getPayItems: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(PayItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayItems: t.procedure
    .input(PayItemSchema)
    .output(PayItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
