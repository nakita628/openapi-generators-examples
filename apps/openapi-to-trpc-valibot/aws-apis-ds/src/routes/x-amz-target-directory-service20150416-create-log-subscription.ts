import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLogSubscriptionRequestSchema,
  CreateLogSubscriptionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateLogSubscriptionRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateLogSubscription: t.procedure
    .input(CreateLogSubscriptionRequestSchema)
    .output(CreateLogSubscriptionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
