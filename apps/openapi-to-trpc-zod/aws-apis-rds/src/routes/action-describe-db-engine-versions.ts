import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBEngineVersionsRouter = t.router({
  getActionDescribeDBEngineVersions: t.procedure
    .input(
      z.object({
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        DBParameterGroupFamily: z.string().exactOptional(),
        Filters: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        DefaultOnly: z.boolean().exactOptional(),
        ListSupportedCharacterSets: z.boolean().exactOptional(),
        ListSupportedTimezones: z.boolean().exactOptional(),
        IncludeAll: z.boolean().exactOptional(),
        Action: z.literal('DescribeDBEngineVersions'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBEngineVersions: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBEngineVersions'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
