import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeCommandsRequestSchema, DescribeCommandsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeCommandsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeCommands: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCommandsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCommandsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
