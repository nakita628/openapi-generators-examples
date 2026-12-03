import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EarningsOrderObjectSchema, EarningsOrdersSchema } from '../components'

const t = initTRPC.create()

export const EarningsOrdersRouter = t.router({
  getEarningsOrders: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(EarningsOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEarningsOrdersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EarningsOrderObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
