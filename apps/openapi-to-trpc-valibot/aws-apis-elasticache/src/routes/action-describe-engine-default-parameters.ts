import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeEngineDefaultParametersRouter = t.router({
  getActionDescribeEngineDefaultParameters: t.procedure
    .input(
      v.object({
        CacheParameterGroupFamily: v.string(),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEngineDefaultParameters'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEngineDefaultParameters: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEngineDefaultParameters'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
