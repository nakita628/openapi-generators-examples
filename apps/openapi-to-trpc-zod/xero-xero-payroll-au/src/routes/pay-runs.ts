import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PayRunSchema, PayRunsSchema } from '../components'

const t = initTRPC.create()

export const PayRunsRouter = t.router({
  getPayRuns: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(PayRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRuns: t.procedure
    .input(z.array(PayRunSchema))
    .output(PayRunsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunsPayRunID: t.procedure
    .input(
      z.object({ PayRunID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
    .output(PayRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRunsPayRunID: t.procedure
    .input(
      z.object({
        PayRunID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        body: z.array(PayRunSchema).meta({ examples: ['[ { "PayRunStatus": "POSTED" } ]'] }),
      }),
    )
    .output(PayRunsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
