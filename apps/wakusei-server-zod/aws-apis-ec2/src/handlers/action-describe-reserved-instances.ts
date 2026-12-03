import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ReservationIdSchema } from '../components'

export const getActionDescribeReservedInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedInstances',
    description:
      '<p>Describes one or more of the Reserved Instances that you purchased.</p> <p>For more information about Reserved Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-on-demand-reserved-instances.html">Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      OfferingClass: z.enum(['standard', 'convertible']).exactOptional(),
      ReservedInstancesId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ReservationIdSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      OfferingType: z
        .enum([
          'Heavy Utilization',
          'Medium Utilization',
          'Light Utilization',
          'No Upfront',
          'Partial Upfront',
          'All Upfront',
        ])
        .exactOptional(),
      Action: z.literal('DescribeReservedInstances'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeReservedInstances = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeReservedInstances',
    description:
      '<p>Describes one or more of the Reserved Instances that you purchased.</p> <p>For more information about Reserved Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-on-demand-reserved-instances.html">Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeReservedInstances'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
