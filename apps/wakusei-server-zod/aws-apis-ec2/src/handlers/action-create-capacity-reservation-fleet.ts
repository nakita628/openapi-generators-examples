import { os } from '@orpc/server'
import * as z from 'zod'
import { ReservationFleetInstanceSpecificationSchema, TagSpecificationSchema } from '../components'

export const getActionCreateCapacityReservationFleet = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCapacityReservationFleet',
    description:
      'Creates a Capacity Reservation Fleet. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-cr-fleets.html#create-crfleet">Create a Capacity Reservation Fleet</a> in the Amazon EC2 User Guide.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AllocationStrategy: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      InstanceTypeSpecification: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ReservationFleetInstanceSpecificationSchema),
      ),
      Tenancy: z.literal('default').exactOptional(),
      TotalTargetCapacity: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      EndDate: z.iso.datetime({ offset: true }).exactOptional(),
      InstanceMatchCriteria: z.literal('open').exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateCapacityReservationFleet'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCapacityReservationFleet = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCapacityReservationFleet',
    description:
      'Creates a Capacity Reservation Fleet. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/work-with-cr-fleets.html#create-crfleet">Create a Capacity Reservation Fleet</a> in the Amazon EC2 User Guide.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateCapacityReservationFleet'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
