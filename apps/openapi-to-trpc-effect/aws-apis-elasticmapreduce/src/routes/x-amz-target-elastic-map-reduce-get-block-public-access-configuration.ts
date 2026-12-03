import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetBlockPublicAccessConfigurationInputSchema,
  GetBlockPublicAccessConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationRouter = t.router({
  postXAmzTargetElasticMapReduceGetBlockPublicAccessConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetBlockPublicAccessConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(GetBlockPublicAccessConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
