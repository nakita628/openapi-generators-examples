import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BenefitObjectSchema, BenefitSchema, BenefitsSchema } from '../components'

const t = initTRPC.create()

export const BenefitsRouter = t.router({
  getBenefits: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()) })))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(BenefitObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
