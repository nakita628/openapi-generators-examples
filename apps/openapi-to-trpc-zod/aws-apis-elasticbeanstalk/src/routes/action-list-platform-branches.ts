import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListPlatformBranchesRouter = t.router({
  getActionListPlatformBranches: t.procedure
    .input(
      z.object({
        Filters: z.array(SearchFilterSchema).exactOptional(),
        MaxRecords: z.int().min(1).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListPlatformBranches'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPlatformBranches: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListPlatformBranches'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
