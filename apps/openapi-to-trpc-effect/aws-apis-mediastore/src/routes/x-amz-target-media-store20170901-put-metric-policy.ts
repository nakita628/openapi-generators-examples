import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutMetricPolicyInputSchema, PutMetricPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901PutMetricPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901PutMetricPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutMetricPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutMetricPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
