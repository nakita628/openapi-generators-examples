import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMetricPolicyInputSchema, GetMetricPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901GetMetricPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901GetMetricPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetMetricPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(GetMetricPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
