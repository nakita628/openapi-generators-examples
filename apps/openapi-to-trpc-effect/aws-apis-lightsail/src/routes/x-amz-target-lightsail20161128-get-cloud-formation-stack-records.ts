import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCloudFormationStackRecordsRequestSchema,
  GetCloudFormationStackRecordsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetCloudFormationStackRecordsRouter = t.router({
  postXAmzTargetLightsail20161128GetCloudFormationStackRecords: t.procedure
    .input(Schema.toStandardSchemaV1(GetCloudFormationStackRecordsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCloudFormationStackRecordsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
