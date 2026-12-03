import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlatformFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListPlatformVersionsRouter = t.router({
  getActionListPlatformVersions: t.procedure
    .input(
      v.object({
        Filters: v.optional(v.array(PlatformFilterSchema)),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformVersions'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPlatformVersions: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformVersions'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
