import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BenefitObjectSchema, BenefitSchema, BenefitsSchema } from '../components'

const t = initTRPC.create()

export const BenefitsRouter = t.router({
  getBenefits: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(BenefitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBenefits: t.procedure
    .input(BenefitSchema)
    .output(BenefitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBenefitsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(BenefitObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
