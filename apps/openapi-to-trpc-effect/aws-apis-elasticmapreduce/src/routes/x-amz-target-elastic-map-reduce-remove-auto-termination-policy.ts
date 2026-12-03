import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveAutoTerminationPolicyInputSchema,
  RemoveAutoTerminationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRemoveAutoTerminationPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceRemoveAutoTerminationPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveAutoTerminationPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(RemoveAutoTerminationPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
