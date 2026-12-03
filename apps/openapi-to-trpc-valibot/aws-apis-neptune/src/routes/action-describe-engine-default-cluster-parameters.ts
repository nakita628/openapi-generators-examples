import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEngineDefaultClusterParametersRouter = t.router({
  getActionDescribeEngineDefaultClusterParameters: t.procedure
    .input(
      v.object({
        DBParameterGroupFamily: v.string(),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEngineDefaultClusterParameters'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEngineDefaultClusterParameters: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeEngineDefaultClusterParameters'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
