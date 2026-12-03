import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSecurityConfigurationInputSchema,
  DeleteSecurityConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDeleteSecurityConfigurationRouter = t.router({
  postXAmzTargetElasticMapReduceDeleteSecurityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSecurityConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteSecurityConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
