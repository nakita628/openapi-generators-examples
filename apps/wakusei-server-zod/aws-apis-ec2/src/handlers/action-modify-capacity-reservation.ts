import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyCapacityReservation = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyCapacityReservation',
    description:
      "Modifies a Capacity Reservation's capacity and the conditions under which it is to be released. You cannot change a Capacity Reservation's instance type, EBS optimization, instance store settings, platform, Availability Zone, or instance eligibility. If you need to modify any of these attributes, we recommend that you cancel the Capacity Reservation, and then create a new one with the required attributes.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      CapacityReservationId: z.string(),
      InstanceCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      EndDate: z.iso.datetime({ offset: true }).exactOptional(),
      EndDateType: z.enum(['unlimited', 'limited']).exactOptional(),
      Accept: z.stringbool().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      AdditionalInfo: z.string().exactOptional(),
      Action: z.literal('ModifyCapacityReservation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyCapacityReservation',
    description:
      "Modifies a Capacity Reservation's capacity and the conditions under which it is to be released. You cannot change a Capacity Reservation's instance type, EBS optimization, instance store settings, platform, Availability Zone, or instance eligibility. If you need to modify any of these attributes, we recommend that you cancel the Capacity Reservation, and then create a new one with the required attributes.",
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyCapacityReservation'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
