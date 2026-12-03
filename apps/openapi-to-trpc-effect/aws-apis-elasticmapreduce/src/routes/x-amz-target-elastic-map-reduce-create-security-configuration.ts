import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSecurityConfigurationInputSchema,
  CreateSecurityConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceCreateSecurityConfigurationRouter = t.router({
  postXAmzTargetElasticMapReduceCreateSecurityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSecurityConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(CreateSecurityConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
