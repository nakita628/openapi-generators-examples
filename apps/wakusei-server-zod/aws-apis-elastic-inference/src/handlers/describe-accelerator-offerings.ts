import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcceleratorTypeNameSchema,
  DescribeAcceleratorOfferingsResponseSchema,
} from '../components'

export const postDescribeAcceleratorOfferings = os
  .route({
    method: 'POST',
    path: '/describe-accelerator-offerings',
    description:
      '<p> Describes the locations in which a given accelerator type or set of types is present in a given region. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      locationType: z
        .enum(['region', 'availability-zone', 'availability-zone-id'])
        .meta({
          description:
            ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
        }),
      acceleratorTypes: z
        .array(AcceleratorTypeNameSchema)
        .min(0)
        .max(100)
        .meta({ description: ' The list of accelerator types to describe. ' })
        .exactOptional(),
    }),
  )
  .output(DescribeAcceleratorOfferingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
