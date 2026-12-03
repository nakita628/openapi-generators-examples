import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BenefitSchema, SuperannuationObjectSchema, SuperannuationsSchema } from '../components'

const t = initTRPC.create()

export const SuperannuationsRouter = t.router({
  getSuperannuations: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()) })))
    .output(SuperannuationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperannuations: t.procedure
    .input(BenefitSchema)
    .output(SuperannuationObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuperannuationsSuperannuationID: t.procedure
    .input(
      v.object({
        SuperannuationID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SuperannuationObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
