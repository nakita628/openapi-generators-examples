import { type } from 'arktype'

export const AcceleratorTypeNameSchema = type('string')
  .and(/^\S+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AcceleratorTypeNameSchema = typeof AcceleratorTypeNameSchema.infer

export const LocationTypeSchema = type("'region' | 'availability-zone' | 'availability-zone-id'")

export type LocationTypeSchema = typeof LocationTypeSchema.infer

export const LocationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type LocationSchema = typeof LocationSchema.infer

export const AcceleratorTypeOfferingSchema = type({
  'acceleratorType?': type(AcceleratorTypeNameSchema).and(
    type('unknown').describe(' The name of the Elastic Inference Accelerator type. '),
  ),
  'locationType?': type(LocationTypeSchema).and(
    type('unknown').describe(
      ' The location type for the offering. It can assume the following values: region: defines that the offering is at the regional level. availability-zone: defines that the offering is at the availability zone level. availability-zone-id: defines that the offering is at the availability zone level, defined by the availability zone id. ',
    ),
  ),
  'location?': type(LocationSchema).and(
    type('unknown').describe(
      ' The location for the offering. It will return either the region, availability zone or availability zone id for the offering depending on the locationType value. ',
    ),
  ),
}).describe(' The offering for an Elastic Inference Accelerator type. ')

export type AcceleratorTypeOfferingSchema = typeof AcceleratorTypeOfferingSchema.infer

export const AcceleratorTypeOfferingListSchema = type(
  type(AcceleratorTypeOfferingSchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type AcceleratorTypeOfferingListSchema = typeof AcceleratorTypeOfferingListSchema.infer

export const DescribeAcceleratorOfferingsResponseSchema = type({
  'acceleratorTypeOfferings?': type(AcceleratorTypeOfferingListSchema).and(
    type('unknown').describe(' The list of accelerator type offerings for a specific location. '),
  ),
})

export type DescribeAcceleratorOfferingsResponseSchema =
  typeof DescribeAcceleratorOfferingsResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestExceptionSchema = typeof BadRequestExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerExceptionSchema = typeof InternalServerExceptionSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const MemoryInfoSchema = type({
  'sizeInMiB?': type(IntegerSchema).and(
    type('unknown').describe(' The size in mebibytes of the Elastic Inference Accelerator type. '),
  ),
}).describe(' The memory information of an Elastic Inference Accelerator type. ')

export type MemoryInfoSchema = typeof MemoryInfoSchema.infer

export const KeySchema = type('string')
  .and(/^\S+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type KeySchema = typeof KeySchema.infer

export const ValueSchema = type('number.integer')

export type ValueSchema = typeof ValueSchema.infer

export const KeyValuePairSchema = type({
  'key?': type(KeySchema).and(
    type('unknown').describe(
      ' The throughput value of the Elastic Inference Accelerator type. It can assume the following values: TFLOPS16bit: the throughput expressed in 16bit TeraFLOPS. TFLOPS32bit: the throughput expressed in 32bit TeraFLOPS. ',
    ),
  ),
  'value?': type(ValueSchema).and(
    type('unknown').describe(' The throughput value of the Elastic Inference Accelerator type. '),
  ),
}).describe(' A throughput entry for an Elastic Inference Accelerator type. ')

export type KeyValuePairSchema = typeof KeyValuePairSchema.infer

export const ThroughputInfoListSchema = type(type(KeyValuePairSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ThroughputInfoListSchema = typeof ThroughputInfoListSchema.infer

export const AcceleratorTypeSchema = type({
  'acceleratorTypeName?': type(AcceleratorTypeNameSchema).and(
    type('unknown').describe(' The name of the Elastic Inference Accelerator type. '),
  ),
  'memoryInfo?': type(MemoryInfoSchema).and(
    type('unknown').describe(' The memory information of the Elastic Inference Accelerator type. '),
  ),
  'throughputInfo?': type(ThroughputInfoListSchema).and(
    type('unknown').describe(
      ' The throughput information of the Elastic Inference Accelerator type. ',
    ),
  ),
}).describe(' The details of an Elastic Inference Accelerator type. ')

export type AcceleratorTypeSchema = typeof AcceleratorTypeSchema.infer

export const AcceleratorTypeListSchema = type(type(AcceleratorTypeSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type AcceleratorTypeListSchema = typeof AcceleratorTypeListSchema.infer

export const DescribeAcceleratorTypesResponseSchema = type({
  'acceleratorTypes?': type(AcceleratorTypeListSchema).and(
    type('unknown').describe(' The available accelerator types. '),
  ),
})

export type DescribeAcceleratorTypesResponseSchema =
  typeof DescribeAcceleratorTypesResponseSchema.infer

export const AcceleratorHealthStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AcceleratorHealthStatusSchema = typeof AcceleratorHealthStatusSchema.infer

export const ElasticInferenceAcceleratorHealthSchema = type({
  'status?': type(AcceleratorHealthStatusSchema).and(
    type('unknown').describe(' The health status of the Elastic Inference Accelerator. '),
  ),
}).describe(' The health details of an Elastic Inference Accelerator. ')

export type ElasticInferenceAcceleratorHealthSchema =
  typeof ElasticInferenceAcceleratorHealthSchema.infer

export const AcceleratorIdSchema = type('string')
  .and(/^eia-[0-9a-f]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AcceleratorIdSchema = typeof AcceleratorIdSchema.infer

export const AvailabilityZoneSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AvailabilityZoneSchema = typeof AvailabilityZoneSchema.infer

export const ResourceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1283 || ctx.mustBe('at most 1283 characters'))

export type ResourceArnSchema = typeof ResourceArnSchema.infer

export const ElasticInferenceAcceleratorSchema = type({
  'acceleratorHealth?': type(ElasticInferenceAcceleratorHealthSchema).and(
    type('unknown').describe(' The health of the Elastic Inference Accelerator. '),
  ),
  'acceleratorType?': type(AcceleratorTypeNameSchema).and(
    type('unknown').describe(' The type of the Elastic Inference Accelerator. '),
  ),
  'acceleratorId?': type(AcceleratorIdSchema).and(
    type('unknown').describe(' The ID of the Elastic Inference Accelerator. '),
  ),
  'availabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe(
      ' The availability zone where the Elastic Inference Accelerator is present. ',
    ),
  ),
  'attachedResource?': type(ResourceArnSchema).and(
    type('unknown').describe(
      ' The ARN of the resource that the Elastic Inference Accelerator is attached to. ',
    ),
  ),
}).describe(' The details of an Elastic Inference Accelerator. ')

export type ElasticInferenceAcceleratorSchema = typeof ElasticInferenceAcceleratorSchema.infer

export const ElasticInferenceAcceleratorSetSchema = type(ElasticInferenceAcceleratorSchema).array()

export type ElasticInferenceAcceleratorSetSchema = typeof ElasticInferenceAcceleratorSetSchema.infer

export const NextTokenSchema = type('string')
  .and(/^[A-Za-z0-9+\/]+={0,2}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NextTokenSchema = typeof NextTokenSchema.infer

export const DescribeAcceleratorsResponseSchema = type({
  'acceleratorSet?': type(ElasticInferenceAcceleratorSetSchema).and(
    type('unknown').describe(' The details of the Elastic Inference Accelerators. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
    ),
  ),
})

export type DescribeAcceleratorsResponseSchema = typeof DescribeAcceleratorsResponseSchema.infer

export const FilterNameSchema = type('string')
  .and(/^\S+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type FilterNameSchema = typeof FilterNameSchema.infer

export const StringSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length <= 500000 || ctx.mustBe('at most 500000 characters'))

export type StringSchema = typeof StringSchema.infer

export const ValueStringListSchema = type(type(StringSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ValueStringListSchema = typeof ValueStringListSchema.infer

export const FilterSchema = type({
  'name?': type(FilterNameSchema).and(
    type('unknown').describe(
      ' The filter name for the Elastic Inference Accelerator list. It can assume the following values: accelerator-type: the type of Elastic Inference Accelerator to filter for. instance-id: an EC2 instance id to filter for. ',
    ),
  ),
  'values?': type(ValueStringListSchema).and(
    type('unknown').describe(
      ' The values for the filter of the Elastic Inference Accelerator list. ',
    ),
  ),
}).describe(' A filter expression for the Elastic Inference Accelerator list. ')

export type FilterSchema = typeof FilterSchema.infer

export const TagValueSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMapSchema = typeof TagMapSchema.infer

export const ListTagsForResourceResultSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(' The tags of the Elastic Inference Accelerator. '),
  ),
})

export type ListTagsForResourceResultSchema = typeof ListTagsForResourceResultSchema.infer

export const TagResourceResultSchema = type({})

export type TagResourceResultSchema = typeof TagResourceResultSchema.infer

export const UntagResourceResultSchema = type({})

export type UntagResourceResultSchema = typeof UntagResourceResultSchema.infer

export const TagKeySchema = type('string')
  .and(/^\S$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const AcceleratorIdListSchema = type(type(AcceleratorIdSchema).array()).and(
  type('0 <= unknown[] <= 1000'),
)

export type AcceleratorIdListSchema = typeof AcceleratorIdListSchema.infer

export const AcceleratorTypeNameListSchema = type(type(AcceleratorTypeNameSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type AcceleratorTypeNameListSchema = typeof AcceleratorTypeNameListSchema.infer

export const DescribeAcceleratorOfferingsRequestSchema = type({
  locationType: type(LocationTypeSchema).and(
    type('unknown').describe(
      ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
    ),
  ),
  'acceleratorTypes?': type(AcceleratorTypeNameListSchema).and(
    type('unknown').describe(' The list of accelerator types to describe. '),
  ),
})

export type DescribeAcceleratorOfferingsRequestSchema =
  typeof DescribeAcceleratorOfferingsRequestSchema.infer

export const DescribeAcceleratorTypesRequestSchema = type({})

export type DescribeAcceleratorTypesRequestSchema =
  typeof DescribeAcceleratorTypesRequestSchema.infer

export const FilterListSchema = type(type(FilterSchema).array()).and(type('0 <= unknown[] <= 100'))

export type FilterListSchema = typeof FilterListSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const DescribeAcceleratorsRequestSchema = type({
  'acceleratorIds?': type(AcceleratorIdListSchema).and(
    type('unknown').describe(' The IDs of the accelerators to describe. '),
  ),
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
    ),
  ),
})

export type DescribeAcceleratorsRequestSchema = typeof DescribeAcceleratorsRequestSchema.infer

export const ResourceARNSchema = type('string')
  .and(
    /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type ResourceARNSchema = typeof ResourceARNSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(' The tags to add to the Elastic Inference Accelerator. '),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer
