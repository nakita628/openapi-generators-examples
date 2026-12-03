import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeOperatingSystemsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeOperatingSystemsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeOperatingSystems: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeOperatingSystemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
