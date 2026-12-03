import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeConnectionLoaRequestSchema,
  DescribeConnectionLoaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeConnectionLoaRouter = t.router({
  postXAmzTargetOvertureServiceDescribeConnectionLoa: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConnectionLoaRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConnectionLoaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
