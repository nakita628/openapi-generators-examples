import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAutoTerminationPolicyInputSchema,
  GetAutoTerminationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetAutoTerminationPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceGetAutoTerminationPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetAutoTerminationPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(GetAutoTerminationPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
