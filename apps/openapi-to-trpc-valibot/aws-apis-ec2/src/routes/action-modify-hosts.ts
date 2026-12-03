import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DedicatedHostIdSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyHostsRouter = t.router({
  getActionModifyHosts: t.procedure
    .input(
      v.object({
        AutoPlacement: v.optional(v.picklist(['on', 'off'])),
        HostId: v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
        HostRecovery: v.optional(v.picklist(['on', 'off'])),
        InstanceType: v.optional(v.string()),
        InstanceFamily: v.optional(v.string()),
        HostMaintenance: v.optional(v.picklist(['on', 'off'])),
        Action: v.literal('ModifyHosts'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyHosts: t.procedure
    .input(v.object({ Action: v.literal('ModifyHosts'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
