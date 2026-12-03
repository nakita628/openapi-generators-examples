import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSoftwareUpdatesRequestSchema, GetSoftwareUpdatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdates: t.procedure
    .input(Schema.toStandardSchemaV1(GetSoftwareUpdatesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSoftwareUpdatesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
