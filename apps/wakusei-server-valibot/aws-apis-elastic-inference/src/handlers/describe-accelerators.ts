import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AcceleratorIdSchema,
  DescribeAcceleratorsResponseSchema,
  FilterSchema,
} from '../components'

export const postDescribeAccelerators = os
  .route({
    method: 'POST',
    path: '/describe-accelerators',
    description:
      '<p> Describes information over a provided set of accelerators belonging to an account. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      acceleratorIds: v.optional(
        v.pipe(
          v.pipe(v.array(AcceleratorIdSchema), v.minLength(0), v.maxLength(1000)),
          v.description(' The IDs of the accelerators to describe. '),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(100)),
          v.description(
            ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
          ),
        ),
      ),
    }),
  )
  .output(DescribeAcceleratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
