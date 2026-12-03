import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DedicatedHostIdSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyHostsRouter = t.router({
  getActionModifyHosts: t.procedure
    .input(
      z.object({
        AutoPlacement: z.enum(['on', 'off']).exactOptional(),
        HostId: z.array(z.intersection(DedicatedHostIdSchema, z.any())),
        HostRecovery: z.enum(['on', 'off']).exactOptional(),
        InstanceType: z.string().exactOptional(),
        InstanceFamily: z.string().exactOptional(),
        HostMaintenance: z.enum(['on', 'off']).exactOptional(),
        Action: z.literal('ModifyHosts'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyHosts: t.procedure
    .input(z.object({ Action: z.literal('ModifyHosts'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
