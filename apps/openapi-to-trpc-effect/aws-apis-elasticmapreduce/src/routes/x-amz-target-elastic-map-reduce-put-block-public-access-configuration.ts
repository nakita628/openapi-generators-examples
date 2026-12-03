import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutBlockPublicAccessConfigurationInputSchema,
  PutBlockPublicAccessConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReducePutBlockPublicAccessConfigurationRouter = t.router({
  postXAmzTargetElasticMapReducePutBlockPublicAccessConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(PutBlockPublicAccessConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(PutBlockPublicAccessConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
