import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PayRunObjectSchema, PayRunSchema, PayRunsSchema } from '../components'

const t = initTRPC.create()

export const PayRunsRouter = t.router({
  getPayRuns: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        status: z.enum(['Draft', 'Posted']).exactOptional(),
      }),
    )
    .output(PayRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRuns: t.procedure
    .input(PayRunSchema)
    .output(PayRunObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunsPayRunID: t.procedure
    .input(z.object({ PayRunID: z.uuid() }))
    .output(PayRunObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
