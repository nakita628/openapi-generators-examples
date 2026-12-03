import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterDBProxyTargetsRouter = t.router({
  getActionDeregisterDBProxyTargets: t.procedure
    .input(
      z.object({
        DBProxyName: z.string(),
        TargetGroupName: z.string().exactOptional(),
        DBInstanceIdentifiers: z.array(StringSchema).exactOptional(),
        DBClusterIdentifiers: z.array(StringSchema).exactOptional(),
        Action: z.literal('DeregisterDBProxyTargets'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterDBProxyTargets: t.procedure
    .input(
      z.object({ Action: z.literal('DeregisterDBProxyTargets'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
