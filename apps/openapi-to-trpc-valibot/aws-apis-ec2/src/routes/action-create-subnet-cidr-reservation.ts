import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSubnetCidrReservationRouter = t.router({
  getActionCreateSubnetCidrReservation: t.procedure
    .input(
      v.object({
        SubnetId: v.string(),
        Cidr: v.string(),
        ReservationType: v.picklist(['prefix', 'explicit']),
        Description: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateSubnetCidrReservation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSubnetCidrReservation: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateSubnetCidrReservation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
