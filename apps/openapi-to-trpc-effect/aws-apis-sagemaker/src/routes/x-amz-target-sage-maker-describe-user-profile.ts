import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeUserProfileRequestSchema, DescribeUserProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeUserProfileRouter = t.router({
  postXAmzTargetSageMakerDescribeUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUserProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUserProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
