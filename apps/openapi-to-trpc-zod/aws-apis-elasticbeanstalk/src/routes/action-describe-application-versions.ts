import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VersionLabelSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeApplicationVersionsRouter = t.router({
  getActionDescribeApplicationVersions: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100).exactOptional(),
        VersionLabels: z.array(VersionLabelSchema).exactOptional(),
        MaxRecords: z.int().min(1).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeApplicationVersions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeApplicationVersions: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeApplicationVersions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
