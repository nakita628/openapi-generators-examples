import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheSecurityGroupRouter = t.router({
  getActionCreateCacheSecurityGroup: t.procedure
    .input(
      z.object({
        CacheSecurityGroupName: z.string(),
        Description: z.string(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateCacheSecurityGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheSecurityGroup: t.procedure
    .input(
      z.object({ Action: z.literal('CreateCacheSecurityGroup'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
