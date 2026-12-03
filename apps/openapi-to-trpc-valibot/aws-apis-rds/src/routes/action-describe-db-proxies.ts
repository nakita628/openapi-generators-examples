import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBProxiesRouter = t.router({
  getActionDescribeDBProxies: t.procedure
    .input(
      v.object({
        DBProxyName: v.optional(v.string()),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        Marker: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(100))),
        Action: v.literal('DescribeDBProxies'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBProxies: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBProxies'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
