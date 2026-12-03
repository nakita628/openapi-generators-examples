import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLimitsInputSchema, DescribeLimitsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DescribeLimitsRouter = t.router({
  postXAmzTargetKinesis20131202DescribeLimits: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLimitsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeLimitsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
