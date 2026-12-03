import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutAutoTerminationPolicyInputSchema,
  PutAutoTerminationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReducePutAutoTerminationPolicyRouter = t.router({
  postXAmzTargetElasticMapReducePutAutoTerminationPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutAutoTerminationPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutAutoTerminationPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
