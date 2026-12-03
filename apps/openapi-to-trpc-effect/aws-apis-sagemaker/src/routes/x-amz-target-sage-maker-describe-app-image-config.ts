import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAppImageConfigRequestSchema,
  DescribeAppImageConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAppImageConfigRouter = t.router({
  postXAmzTargetSageMakerDescribeAppImageConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAppImageConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAppImageConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
