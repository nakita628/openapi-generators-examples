import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ServiceUpdateStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeServiceUpdatesRouter = t.router({
  getActionDescribeServiceUpdates: t.procedure
    .input(
      v.object({
        ServiceUpdateName: v.optional(v.string()),
        ServiceUpdateStatus: v.optional(v.pipe(v.array(ServiceUpdateStatusSchema), v.maxLength(3))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeServiceUpdates'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeServiceUpdates: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeServiceUpdates'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
