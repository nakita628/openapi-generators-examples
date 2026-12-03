import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutCapacityAssignmentConfigurationInputSchema,
  PutCapacityAssignmentConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationRouter = t.router({
  postXAmzTargetAmazonAthenaPutCapacityAssignmentConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(PutCapacityAssignmentConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(PutCapacityAssignmentConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
