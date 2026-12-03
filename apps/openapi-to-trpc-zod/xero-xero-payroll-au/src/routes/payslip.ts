import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PayslipLinesSchema, PayslipObjectSchema, PayslipsSchema } from '../components'

const t = initTRPC.create()

export const PayslipRouter = t.router({
  getPayslipPayslipID: t.procedure
    .input(
      z.object({
        PayslipID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(PayslipObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayslipPayslipID: t.procedure
    .input(
      z.object({
        PayslipID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        body: z.array(PayslipLinesSchema),
      }),
    )
    .output(PayslipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
