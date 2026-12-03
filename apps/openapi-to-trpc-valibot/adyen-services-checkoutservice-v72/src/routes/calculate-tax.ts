import { initTRPC, TRPCError } from '@trpc/server'
import { CalculateTaxRequestSchema, CalculateTaxResponseSchema } from '../components'

const t = initTRPC.create()

export const calculateTaxRouter = t.router({
  postCalculateTax: t.procedure
    .input(CalculateTaxRequestSchema)
    .output(CalculateTaxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
