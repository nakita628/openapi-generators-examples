import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBLogFilesRouter = t.router({
  getActionDescribeDBLogFiles: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        FilenameContains: v.optional(v.string()),
        FileLastWritten: v.optional(v.pipe(v.number(), v.integer())),
        FileSize: v.optional(v.pipe(v.number(), v.integer())),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBLogFiles'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBLogFiles: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBLogFiles'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
