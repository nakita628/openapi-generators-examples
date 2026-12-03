import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateResourceDataSyncRequestSchema,
  CreateResourceDataSyncResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateResourceDataSyncRouter = t.router({
  postXAmzTargetAmazonSSMCreateResourceDataSync: t.procedure
    .input(Schema.toStandardSchemaV1(CreateResourceDataSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateResourceDataSyncResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
