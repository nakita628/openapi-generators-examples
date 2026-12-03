import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PayslipObjectSchema, PayslipsSchema } from '../components'

const t = initTRPC.create()

export const PayslipsRouter = t.router({
  getPayslips: t.procedure
    .input(z.object({ page: z.int().exactOptional(), PayRunID: z.uuid() }))
    .output(PayslipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayslipsPayslipID: t.procedure
    .input(z.object({ PayslipID: z.uuid() }))
    .output(PayslipObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
