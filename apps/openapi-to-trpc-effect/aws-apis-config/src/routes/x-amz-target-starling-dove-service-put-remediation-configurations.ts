import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutRemediationConfigurationsRequestSchema,
  PutRemediationConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutRemediationConfigurationsRouter = t.router({
  postXAmzTargetStarlingDoveServicePutRemediationConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(PutRemediationConfigurationsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRemediationConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
