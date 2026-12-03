import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterNameValueSchema } from '../components'

const t = initTRPC.create()

export const ActionResetCacheParameterGroupRouter = t.router({
  getActionResetCacheParameterGroup: t.procedure
    .input(
      z.object({
        CacheParameterGroupName: z.string(),
        ResetAllParameters: z.boolean().exactOptional(),
        ParameterNameValues: z
          .array(z.intersection(ParameterNameValueSchema, z.any()))
          .exactOptional(),
        Action: z.literal('ResetCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetCacheParameterGroup: t.procedure
    .input(
      z.object({ Action: z.literal('ResetCacheParameterGroup'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
