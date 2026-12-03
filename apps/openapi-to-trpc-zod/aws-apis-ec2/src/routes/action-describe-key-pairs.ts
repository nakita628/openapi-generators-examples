import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, KeyPairIdSchema, KeyPairNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeKeyPairsRouter = t.router({
  getActionDescribeKeyPairs: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        KeyName: z.array(z.intersection(KeyPairNameSchema, z.any())).exactOptional(),
        KeyPairId: z.array(z.intersection(KeyPairIdSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        IncludePublicKey: z.boolean().exactOptional(),
        Action: z.literal('DescribeKeyPairs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeKeyPairs: t.procedure
    .input(z.object({ Action: z.literal('DescribeKeyPairs'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
