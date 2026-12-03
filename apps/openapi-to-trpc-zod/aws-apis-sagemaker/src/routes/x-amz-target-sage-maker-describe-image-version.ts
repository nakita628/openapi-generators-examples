import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeImageVersionRequestSchema,
  DescribeImageVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeImageVersionRouter = t.router({
  postXAmzTargetSageMakerDescribeImageVersion: t.procedure
    .input(DescribeImageVersionRequestSchema)
    .output(DescribeImageVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
