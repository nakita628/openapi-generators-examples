import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateHomeRegionControlRequestSchema,
  CreateHomeRegionControlResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlRouter = t.router({
  postXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControl: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHomeRegionControlRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHomeRegionControlResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
