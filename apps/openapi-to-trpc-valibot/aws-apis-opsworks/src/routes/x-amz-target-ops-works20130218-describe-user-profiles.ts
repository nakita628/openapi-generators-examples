import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeUserProfilesRequestSchema, DescribeUserProfilesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeUserProfilesRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeUserProfiles: t.procedure
    .input(DescribeUserProfilesRequestSchema)
    .output(DescribeUserProfilesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
