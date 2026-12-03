import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReservationFleetInstanceSpecificationSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCapacityReservationFleetRouter = t.router({
  getActionCreateCapacityReservationFleet: t.procedure
    .input(
      z.object({
        AllocationStrategy: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        InstanceTypeSpecification: z.array(ReservationFleetInstanceSpecificationSchema),
        Tenancy: z.literal('default').exactOptional(),
        TotalTargetCapacity: z.int(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        InstanceMatchCriteria: z.literal('open').exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateCapacityReservationFleet'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCapacityReservationFleet: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateCapacityReservationFleet'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
