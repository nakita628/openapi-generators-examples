import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateResourceDataSyncRequestSchema,
  UpdateResourceDataSyncResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateResourceDataSyncRouter = t.router({
  postXAmzTargetAmazonSSMUpdateResourceDataSync: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateResourceDataSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateResourceDataSyncResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
