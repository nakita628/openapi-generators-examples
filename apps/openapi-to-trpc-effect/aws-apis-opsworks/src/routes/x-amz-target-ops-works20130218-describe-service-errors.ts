import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeServiceErrorsRequestSchema,
  DescribeServiceErrorsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeServiceErrorsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeServiceErrors: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeServiceErrorsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeServiceErrorsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
