import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBEngineVersionsRouter = t.router({
  getActionDescribeDBEngineVersions: t.procedure
    .input(
      v.object({
        Engine: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        DBParameterGroupFamily: v.optional(v.string()),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        DefaultOnly: v.optional(v.boolean()),
        ListSupportedCharacterSets: v.optional(v.boolean()),
        ListSupportedTimezones: v.optional(v.boolean()),
        IncludeAll: v.optional(v.boolean()),
        Action: v.literal('DescribeDBEngineVersions'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBEngineVersions: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBEngineVersions'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
