import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCapacityAssignmentConfigurationInputSchema,
  GetCapacityAssignmentConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationRouter = t.router({
  postXAmzTargetAmazonAthenaGetCapacityAssignmentConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetCapacityAssignmentConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(GetCapacityAssignmentConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
