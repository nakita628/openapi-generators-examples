import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DedicatedHostIdSchema } from '../components'

const t = initTRPC.create()

export const ActionReleaseHostsRouter = t.router({
  getActionReleaseHosts: t.procedure
    .input(
      v.object({
        HostId: v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
        Action: v.literal('ReleaseHosts'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReleaseHosts: t.procedure
    .input(v.object({ Action: v.literal('ReleaseHosts'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
