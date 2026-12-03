import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceleratorIdSchema,
  AcceleratorTypeNameSchema,
  DescribeAcceleratorOfferingsResponseSchema,
  DescribeAcceleratorTypesResponseSchema,
  DescribeAcceleratorsResponseSchema,
  FilterSchema,
  ListTagsForResourceResultSchema,
  TagKeySchema,
  TagResourceResultSchema,
  TagValueSchema,
  UntagResourceResultSchema,
} from './components'

export const contract = {
  postDescribeAcceleratorOfferings: oc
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
    .output(DescribeAcceleratorOfferingsResponseSchema),
  getDescribeAcceleratorTypes: oc
    .route({
      method: 'GET',
      path: '/describe-accelerator-types',
      description:
        '<p> Describes the accelerator types available in a given region, as well as their characteristics, such as memory and throughput. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
      successDescription: 'Success',
    })
    .output(DescribeAcceleratorTypesResponseSchema),
  postDescribeAccelerators: oc
    .route({
      method: 'POST',
      path: '/describe-accelerators',
      description:
        '<p> Describes information over a provided set of accelerators belonging to an account. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        acceleratorIds: z
          .array(AcceleratorIdSchema)
          .min(0)
          .max(1000)
          .meta({ description: ' The IDs of the accelerators to describe. ' })
          .exactOptional(),
        filters: z
          .array(FilterSchema)
          .min(0)
          .max(100)
          .meta({
            description:
              ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeAcceleratorsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description:
        '<p> Returns all tags of an Elastic Inference Accelerator. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
          )
          .min(1)
          .max(1011),
      }),
    )
    .output(ListTagsForResourceResultSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        '<p> Adds the specified tags to an Elastic Inference Accelerator. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
          )
          .min(1)
          .max(1011),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: ' The tags to add to the Elastic Inference Accelerator. ' }),
      }),
    )
    .output(TagResourceResultSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        '<p> Removes the specified tags from an Elastic Inference Accelerator. </p> <p> February 15, 2023: Starting April 15, 2023, AWS will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
          )
          .min(1)
          .max(1011),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(50),
        ),
      }),
    )
    .output(UntagResourceResultSchema),
}
