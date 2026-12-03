import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeUserProfileRequestSchema, DescribeUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419DescribeUserProfileRouter = t.router({
  postXAmzTargetCodeStar20170419DescribeUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUserProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUserProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
