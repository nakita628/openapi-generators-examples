import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateHostsRouter = t.router({
  getActionAllocateHosts: t.procedure
    .input(
      v.object({
        AutoPlacement: v.optional(v.picklist(['on', 'off'])),
        AvailabilityZone: v.string(),
        ClientToken: v.optional(v.string()),
        InstanceType: v.optional(v.string()),
        InstanceFamily: v.optional(v.string()),
        Quantity: v.pipe(v.number(), v.integer()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        HostRecovery: v.optional(v.picklist(['on', 'off'])),
        OutpostArn: v.optional(v.string()),
        HostMaintenance: v.optional(v.picklist(['on', 'off'])),
        Action: v.literal('AllocateHosts'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateHosts: t.procedure
    .input(v.object({ Action: v.literal('AllocateHosts'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
