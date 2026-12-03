import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFeatureGroupRequestSchema,
  DescribeFeatureGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeFeatureGroupRouter = t.router({
  postXAmzTargetSageMakerDescribeFeatureGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFeatureGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFeatureGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
