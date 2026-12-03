import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyCacheSubnetGroupRouter = t.router({
  getActionModifyCacheSubnetGroup: t.procedure
    .input(
      z.object({
        CacheSubnetGroupName: z.string(),
        CacheSubnetGroupDescription: z.string().exactOptional(),
        SubnetIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('ModifyCacheSubnetGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCacheSubnetGroup: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
