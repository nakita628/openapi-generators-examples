import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSettingsRequestSchema, DescribeSettingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeSettingsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeSettings: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSettingsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
