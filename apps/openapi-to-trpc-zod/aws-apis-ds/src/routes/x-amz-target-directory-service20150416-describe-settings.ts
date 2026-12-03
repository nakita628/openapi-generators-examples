import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeSettingsRequestSchema, DescribeSettingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeSettingsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeSettings: t.procedure
    .input(DescribeSettingsRequestSchema)
    .output(DescribeSettingsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
