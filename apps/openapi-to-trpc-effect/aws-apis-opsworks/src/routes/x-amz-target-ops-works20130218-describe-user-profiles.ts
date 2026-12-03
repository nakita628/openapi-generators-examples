import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeUserProfilesRequestSchema, DescribeUserProfilesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeUserProfilesRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeUserProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUserProfilesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUserProfilesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
