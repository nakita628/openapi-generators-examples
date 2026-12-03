import { initTRPC, TRPCError } from '@trpc/server'
import { PutAppsListRequestSchema, PutAppsListResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutAppsListRouter = t.router({
  postXAmzTargetAWSFMS20180101PutAppsList: t.procedure
    .input(PutAppsListRequestSchema)
    .output(PutAppsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
