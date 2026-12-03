import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DhcpOptionsIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDhcpOptionsRouter = t.router({
  getActionDescribeDhcpOptions: t.procedure
    .input(
      z.object({
        DhcpOptionsId: z.array(z.intersection(DhcpOptionsIdSchema, z.any())).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        Action: z.literal('DescribeDhcpOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDhcpOptions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeDhcpOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
