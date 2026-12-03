import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheSubnetGroupRouter = t.router({
  getActionCreateCacheSubnetGroup: t.procedure
    .input(
      z.object({
        CacheSubnetGroupName: z.string(),
        CacheSubnetGroupDescription: z.string(),
        SubnetIds: z.array(z.intersection(StringSchema, z.any())),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateCacheSubnetGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheSubnetGroup: t.procedure
    .input(
      z.object({ Action: z.literal('CreateCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
