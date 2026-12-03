import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeInterconnectLoaRequestSchema,
  DescribeInterconnectLoaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeInterconnectLoaRouter = t.router({
  postXAmzTargetOvertureServiceDescribeInterconnectLoa: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeInterconnectLoaRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeInterconnectLoaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
