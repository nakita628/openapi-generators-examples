import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRemediationConfigurationRequestSchema,
  DeleteRemediationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteRemediationConfigurationRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteRemediationConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRemediationConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRemediationConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
