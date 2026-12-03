import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeCommandsRequestSchema, DescribeCommandsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeCommandsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeCommands: t.procedure
    .input(DescribeCommandsRequestSchema)
    .output(DescribeCommandsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
