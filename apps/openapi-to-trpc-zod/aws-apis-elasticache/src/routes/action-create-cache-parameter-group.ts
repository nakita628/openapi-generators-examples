import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheParameterGroupRouter = t.router({
  getActionCreateCacheParameterGroup: t.procedure
    .input(
      z.object({
        CacheParameterGroupName: z.string(),
        CacheParameterGroupFamily: z.string(),
        Description: z.string(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
