import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSubnetCidrReservationRouter = t.router({
  getActionCreateSubnetCidrReservation: t.procedure
    .input(
      z.object({
        SubnetId: z.string(),
        Cidr: z.string(),
        ReservationType: z.enum(['prefix', 'explicit']),
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateSubnetCidrReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSubnetCidrReservation: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateSubnetCidrReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
