import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CapacityReservationPreferenceSchema, CapacityReservationTargetSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceCapacityReservationAttributesRouter = t.router({
  getActionModifyInstanceCapacityReservationAttributes: t.procedure
    .input(
      v.object({
        InstanceId: v.string(),
        CapacityReservationSpecification: v.pipe(
          v.partial(
            v.object({
              CapacityReservationPreference: v.intersect([
                CapacityReservationPreferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>Indicates the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs as an On-Demand Instance.</p> </li> </ul>",
                  ),
                ),
              ]),
              CapacityReservationTarget: v.intersect([
                CapacityReservationTargetSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about the target Capacity Reservation or Capacity Reservation group.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "<p>Describes an instance's Capacity Reservation targeting option. You can specify only one parameter at a time. If you specify <code>CapacityReservationPreference</code> and <code>CapacityReservationTarget</code>, the request fails.</p> <p>Use the <code>CapacityReservationPreference</code> parameter to configure the instance to run as an On-Demand Instance or to run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). Use the <code>CapacityReservationTarget</code> parameter to explicitly target a specific Capacity Reservation or a Capacity Reservation group.</p>",
          ),
        ),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyInstanceCapacityReservationAttributes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceCapacityReservationAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyInstanceCapacityReservationAttributes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
