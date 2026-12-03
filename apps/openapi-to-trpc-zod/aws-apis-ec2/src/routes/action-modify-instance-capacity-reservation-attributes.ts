import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CapacityReservationPreferenceSchema, CapacityReservationTargetSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceCapacityReservationAttributesRouter = t.router({
  getActionModifyInstanceCapacityReservationAttributes: t.procedure
    .input(
      z.object({
        InstanceId: z.string(),
        CapacityReservationSpecification: z
          .object({
            CapacityReservationPreference: z
              .intersection(
                CapacityReservationPreferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>Indicates the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs as an On-Demand Instance.</p> </li> </ul>",
                  }),
              )
              .exactOptional(),
            CapacityReservationTarget: z
              .intersection(
                CapacityReservationTargetSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about the target Capacity Reservation or Capacity Reservation group.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "<p>Describes an instance's Capacity Reservation targeting option. You can specify only one parameter at a time. If you specify <code>CapacityReservationPreference</code> and <code>CapacityReservationTarget</code>, the request fails.</p> <p>Use the <code>CapacityReservationPreference</code> parameter to configure the instance to run as an On-Demand Instance or to run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). Use the <code>CapacityReservationTarget</code> parameter to explicitly target a specific Capacity Reservation or a Capacity Reservation group.</p>",
          }),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyInstanceCapacityReservationAttributes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceCapacityReservationAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyInstanceCapacityReservationAttributes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
