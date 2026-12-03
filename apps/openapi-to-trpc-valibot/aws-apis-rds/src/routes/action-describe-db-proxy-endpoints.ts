import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBProxyEndpointsRouter = t.router({
  getActionDescribeDBProxyEndpoints: t.procedure
    .input(
      v.object({
        DBProxyName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
        ),
        DBProxyEndpointName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
        ),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        Marker: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(100))),
        Action: v.literal('DescribeDBProxyEndpoints'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBProxyEndpoints: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBProxyEndpoints'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
