import { initTRPC, TRPCError } from '@trpc/server'
import { IsMemberInGroupsRequestSchema, IsMemberInGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreIsMemberInGroupsRouter = t.router({
  postXAmzTargetAWSIdentityStoreIsMemberInGroups: t.procedure
    .input(IsMemberInGroupsRequestSchema)
    .output(IsMemberInGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
