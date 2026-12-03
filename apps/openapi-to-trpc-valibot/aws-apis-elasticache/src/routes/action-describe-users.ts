import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeUsersRouter = t.router({
  getActionDescribeUsers: t.procedure
    .input(
      v.object({
        Engine: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]*/))),
        UserId: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z0-9\-]*/), v.minCodePoints(1)),
        ),
        Filters: v.optional(v.array(FilterSchema)),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeUsers'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeUsers: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeUsers'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
