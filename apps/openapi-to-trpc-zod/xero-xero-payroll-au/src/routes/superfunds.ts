import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SuperFundSchema, SuperFundsSchema } from '../components'

const t = initTRPC.create()

export const SuperfundsRouter = t.router({
  getSuperfunds: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(SuperFundsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperfunds: t.procedure
    .input(z.array(SuperFundSchema))
    .output(SuperFundsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuperfundsSuperFundID: t.procedure
    .input(
      z.object({
        SuperFundID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(SuperFundsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperfundsSuperFundID: t.procedure
    .input(
      z.object({
        SuperFundID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        body: z.array(SuperFundSchema),
      }),
    )
    .output(SuperFundsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
