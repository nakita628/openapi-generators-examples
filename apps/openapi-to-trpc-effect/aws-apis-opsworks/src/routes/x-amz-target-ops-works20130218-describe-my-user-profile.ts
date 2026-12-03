import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeMyUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeMyUserProfileRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeMyUserProfile: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeMyUserProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
