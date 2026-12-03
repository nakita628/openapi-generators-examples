import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteResourceDataSyncRequestSchema,
  DeleteResourceDataSyncResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteResourceDataSyncRouter = t.router({
  postXAmzTargetAmazonSSMDeleteResourceDataSync: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourceDataSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteResourceDataSyncResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
