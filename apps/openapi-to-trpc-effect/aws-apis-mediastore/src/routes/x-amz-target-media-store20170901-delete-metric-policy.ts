import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteMetricPolicyInputSchema, DeleteMetricPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteMetricPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteMetricPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMetricPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteMetricPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
