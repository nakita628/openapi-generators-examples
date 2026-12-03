import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLoaRequestSchema, LoaSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeLoaRouter = t.router({
  postXAmzTargetOvertureServiceDescribeLoa: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLoaRequestSchema))
    .output(Schema.toStandardSchemaV1(LoaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
