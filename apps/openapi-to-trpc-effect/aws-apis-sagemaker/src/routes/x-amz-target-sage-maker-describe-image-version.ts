import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeImageVersionRequestSchema,
  DescribeImageVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeImageVersionRouter = t.router({
  postXAmzTargetSageMakerDescribeImageVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeImageVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeImageVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
