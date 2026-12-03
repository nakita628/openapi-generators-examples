import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlatformFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListPlatformVersionsRouter = t.router({
  getActionListPlatformVersions: t.procedure
    .input(
      z.object({
        Filters: z.array(PlatformFilterSchema).exactOptional(),
        MaxRecords: z.int().min(1).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListPlatformVersions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPlatformVersions: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListPlatformVersions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
