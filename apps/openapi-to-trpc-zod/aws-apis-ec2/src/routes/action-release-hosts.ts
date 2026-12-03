import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DedicatedHostIdSchema } from '../components'

const t = initTRPC.create()

export const ActionReleaseHostsRouter = t.router({
  getActionReleaseHosts: t.procedure
    .input(
      z.object({
        HostId: z.array(z.intersection(DedicatedHostIdSchema, z.any())),
        Action: z.literal('ReleaseHosts'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReleaseHosts: t.procedure
    .input(z.object({ Action: z.literal('ReleaseHosts'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
