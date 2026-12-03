import { os } from '@orpc/server'
import * as z from 'zod'
import { CapacityReservationPreferenceSchema, CapacityReservationTargetSchema } from '../components'

export const getActionModifyInstanceCapacityReservationAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceCapacityReservationAttributes',
    description:
      'Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure an instance to target a specific Capacity Reservation, run in any <code>open</code> Capacity Reservation with matching attributes, or run On-Demand Instance capacity.',
    successDescription: 'Success',
  })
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
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyInstanceCapacityReservationAttributes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyInstanceCapacityReservationAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyInstanceCapacityReservationAttributes',
    description:
      'Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure an instance to target a specific Capacity Reservation, run in any <code>open</code> Capacity Reservation with matching attributes, or run On-Demand Instance capacity.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyInstanceCapacityReservationAttributes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
