import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribePageRequestSchema, DescribePageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDescribePageRouter = t.router({
  postXAmzTargetSSMContactsDescribePage: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePageRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
