import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateResourceDataSyncRequestSchema,
  CreateResourceDataSyncResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateResourceDataSyncRouter = t.router({
  postXAmzTargetAmazonSSMCreateResourceDataSync: t.procedure
    .input(CreateResourceDataSyncRequestSchema)
    .output(CreateResourceDataSyncResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
