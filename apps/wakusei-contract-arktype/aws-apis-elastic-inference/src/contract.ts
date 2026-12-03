import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        locationType: type("'region' | 'availability-zone' | 'availability-zone-id'").describe(
          ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
        ),
        'acceleratorTypes?': type(type(AcceleratorTypeNameSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(' The list of accelerator types to describe. '),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'acceleratorIds?': type(type(AcceleratorIdSchema).array())
          .and(type('0 <= unknown[] <= 1000'))
          .describe(' The IDs of the accelerators to describe. '),
        'filters?': type(type(FilterSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(
            ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
          ),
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
      type({
        resourceArn: type('string')
          .and(
            /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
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
      type({
        resourceArn: type('string')
          .and(
            /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        tags: type({ '[string]': TagValueSchema }).describe(
          ' The tags to add to the Elastic Inference Accelerator. ',
        ),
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
      type({
        resourceArn: type('string')
          .and(
            /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResultSchema),
}
