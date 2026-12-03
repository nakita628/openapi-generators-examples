import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VersionLabelSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeApplicationVersionsRouter = t.router({
  getActionDescribeApplicationVersions: t.procedure
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        VersionLabels: v.optional(v.array(VersionLabelSchema)),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeApplicationVersions'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeApplicationVersions: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeApplicationVersions'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
