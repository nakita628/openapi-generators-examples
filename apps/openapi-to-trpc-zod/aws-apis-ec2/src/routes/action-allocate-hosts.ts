import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateHostsRouter = t.router({
  getActionAllocateHosts: t.procedure
    .input(
      z.object({
        AutoPlacement: z.enum(['on', 'off']).exactOptional(),
        AvailabilityZone: z.string(),
        ClientToken: z.string().exactOptional(),
        InstanceType: z.string().exactOptional(),
        InstanceFamily: z.string().exactOptional(),
        Quantity: z.int(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        HostRecovery: z.enum(['on', 'off']).exactOptional(),
        OutpostArn: z.string().exactOptional(),
        HostMaintenance: z.enum(['on', 'off']).exactOptional(),
        Action: z.literal('AllocateHosts'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateHosts: t.procedure
    .input(z.object({ Action: z.literal('AllocateHosts'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
