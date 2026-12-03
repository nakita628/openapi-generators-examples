import * as z from 'zod'

export const AcceleratorTypeNameSchema = z.string().regex(/^\S+$/).min(1).max(256)

export type AcceleratorTypeNameSchema = z.infer<typeof AcceleratorTypeNameSchema>

export const LocationTypeSchema = z.enum(['region', 'availability-zone', 'availability-zone-id'])

export type LocationTypeSchema = z.infer<typeof LocationTypeSchema>

export const LocationSchema = z.string().min(1).max(256)

export type LocationSchema = z.infer<typeof LocationSchema>

export const AcceleratorTypeOfferingSchema = z
  .object({
    acceleratorType: z
      .intersection(
        AcceleratorTypeNameSchema,
        z.any().meta({ description: ' The name of the Elastic Inference Accelerator type. ' }),
      )
      .exactOptional(),
    locationType: z
      .intersection(
        LocationTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The location type for the offering. It can assume the following values: region: defines that the offering is at the regional level. availability-zone: defines that the offering is at the availability zone level. availability-zone-id: defines that the offering is at the availability zone level, defined by the availability zone id. ',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationSchema,
        z
          .any()
          .meta({
            description:
              ' The location for the offering. It will return either the region, availability zone or availability zone id for the offering depending on the locationType value. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The offering for an Elastic Inference Accelerator type. ' })

export type AcceleratorTypeOfferingSchema = z.infer<typeof AcceleratorTypeOfferingSchema>

export const AcceleratorTypeOfferingListSchema = z
  .array(AcceleratorTypeOfferingSchema)
  .min(0)
  .max(100)

export type AcceleratorTypeOfferingListSchema = z.infer<typeof AcceleratorTypeOfferingListSchema>

export const DescribeAcceleratorOfferingsResponseSchema = z.object({
  acceleratorTypeOfferings: z
    .intersection(
      AcceleratorTypeOfferingListSchema,
      z
        .any()
        .meta({ description: ' The list of accelerator type offerings for a specific location. ' }),
    )
    .exactOptional(),
})

export type DescribeAcceleratorOfferingsResponseSchema = z.infer<
  typeof DescribeAcceleratorOfferingsResponseSchema
>

export const BadRequestExceptionSchema = z.any()

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const MemoryInfoSchema = z
  .object({
    sizeInMiB: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: ' The size in mebibytes of the Elastic Inference Accelerator type. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The memory information of an Elastic Inference Accelerator type. ' })

export type MemoryInfoSchema = z.infer<typeof MemoryInfoSchema>

export const KeySchema = z.string().regex(/^\S+$/).min(1).max(256)

export type KeySchema = z.infer<typeof KeySchema>

export const ValueSchema = z.int()

export type ValueSchema = z.infer<typeof ValueSchema>

export const KeyValuePairSchema = z
  .object({
    key: z
      .intersection(
        KeySchema,
        z
          .any()
          .meta({
            description:
              ' The throughput value of the Elastic Inference Accelerator type. It can assume the following values: TFLOPS16bit: the throughput expressed in 16bit TeraFLOPS. TFLOPS32bit: the throughput expressed in 32bit TeraFLOPS. ',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        ValueSchema,
        z
          .any()
          .meta({
            description: ' The throughput value of the Elastic Inference Accelerator type. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A throughput entry for an Elastic Inference Accelerator type. ' })

export type KeyValuePairSchema = z.infer<typeof KeyValuePairSchema>

export const ThroughputInfoListSchema = z.array(KeyValuePairSchema).min(0).max(100)

export type ThroughputInfoListSchema = z.infer<typeof ThroughputInfoListSchema>

export const AcceleratorTypeSchema = z
  .object({
    acceleratorTypeName: z
      .intersection(
        AcceleratorTypeNameSchema,
        z.any().meta({ description: ' The name of the Elastic Inference Accelerator type. ' }),
      )
      .exactOptional(),
    memoryInfo: z
      .intersection(
        MemoryInfoSchema,
        z
          .any()
          .meta({
            description: ' The memory information of the Elastic Inference Accelerator type. ',
          }),
      )
      .exactOptional(),
    throughputInfo: z
      .intersection(
        ThroughputInfoListSchema,
        z
          .any()
          .meta({
            description: ' The throughput information of the Elastic Inference Accelerator type. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The details of an Elastic Inference Accelerator type. ' })

export type AcceleratorTypeSchema = z.infer<typeof AcceleratorTypeSchema>

export const AcceleratorTypeListSchema = z.array(AcceleratorTypeSchema).min(0).max(100)

export type AcceleratorTypeListSchema = z.infer<typeof AcceleratorTypeListSchema>

export const DescribeAcceleratorTypesResponseSchema = z.object({
  acceleratorTypes: z
    .intersection(
      AcceleratorTypeListSchema,
      z.any().meta({ description: ' The available accelerator types. ' }),
    )
    .exactOptional(),
})

export type DescribeAcceleratorTypesResponseSchema = z.infer<
  typeof DescribeAcceleratorTypesResponseSchema
>

export const AcceleratorHealthStatusSchema = z.string().min(1).max(256)

export type AcceleratorHealthStatusSchema = z.infer<typeof AcceleratorHealthStatusSchema>

export const ElasticInferenceAcceleratorHealthSchema = z
  .object({
    status: z
      .intersection(
        AcceleratorHealthStatusSchema,
        z.any().meta({ description: ' The health status of the Elastic Inference Accelerator. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The health details of an Elastic Inference Accelerator. ' })

export type ElasticInferenceAcceleratorHealthSchema = z.infer<
  typeof ElasticInferenceAcceleratorHealthSchema
>

export const AcceleratorIdSchema = z
  .string()
  .regex(/^eia-[0-9a-f]+$/)
  .min(1)
  .max(256)

export type AcceleratorIdSchema = z.infer<typeof AcceleratorIdSchema>

export const AvailabilityZoneSchema = z.string().min(1).max(256)

export type AvailabilityZoneSchema = z.infer<typeof AvailabilityZoneSchema>

export const ResourceArnSchema = z.string().min(1).max(1283)

export type ResourceArnSchema = z.infer<typeof ResourceArnSchema>

export const ElasticInferenceAcceleratorSchema = z
  .object({
    acceleratorHealth: z
      .intersection(
        ElasticInferenceAcceleratorHealthSchema,
        z.any().meta({ description: ' The health of the Elastic Inference Accelerator. ' }),
      )
      .exactOptional(),
    acceleratorType: z
      .intersection(
        AcceleratorTypeNameSchema,
        z.any().meta({ description: ' The type of the Elastic Inference Accelerator. ' }),
      )
      .exactOptional(),
    acceleratorId: z
      .intersection(
        AcceleratorIdSchema,
        z.any().meta({ description: ' The ID of the Elastic Inference Accelerator. ' }),
      )
      .exactOptional(),
    availabilityZone: z
      .intersection(
        AvailabilityZoneSchema,
        z
          .any()
          .meta({
            description:
              ' The availability zone where the Elastic Inference Accelerator is present. ',
          }),
      )
      .exactOptional(),
    attachedResource: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              ' The ARN of the resource that the Elastic Inference Accelerator is attached to. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The details of an Elastic Inference Accelerator. ' })

export type ElasticInferenceAcceleratorSchema = z.infer<typeof ElasticInferenceAcceleratorSchema>

export const ElasticInferenceAcceleratorSetSchema = z.array(ElasticInferenceAcceleratorSchema)

export type ElasticInferenceAcceleratorSetSchema = z.infer<
  typeof ElasticInferenceAcceleratorSetSchema
>

export const NextTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9+\/]+={0,2}$/)
  .min(1)
  .max(2048)

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const DescribeAcceleratorsResponseSchema = z.object({
  acceleratorSet: z
    .intersection(
      ElasticInferenceAcceleratorSetSchema,
      z.any().meta({ description: ' The details of the Elastic Inference Accelerators. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAcceleratorsResponseSchema = z.infer<typeof DescribeAcceleratorsResponseSchema>

export const FilterNameSchema = z.string().regex(/^\S+$/).min(1).max(128)

export type FilterNameSchema = z.infer<typeof FilterNameSchema>

export const StringSchema = z.string().regex(/^.*$/).max(500000)

export type StringSchema = z.infer<typeof StringSchema>

export const ValueStringListSchema = z.array(StringSchema).min(0).max(100)

export type ValueStringListSchema = z.infer<typeof ValueStringListSchema>

export const FilterSchema = z
  .object({
    name: z
      .intersection(
        FilterNameSchema,
        z
          .any()
          .meta({
            description:
              ' The filter name for the Elastic Inference Accelerator list. It can assume the following values: accelerator-type: the type of Elastic Inference Accelerator to filter for. instance-id: an EC2 instance id to filter for. ',
          }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ValueStringListSchema,
        z
          .any()
          .meta({
            description: ' The values for the filter of the Elastic Inference Accelerator list. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A filter expression for the Elastic Inference Accelerator list. ' })

export type FilterSchema = z.infer<typeof FilterSchema>

export const TagValueSchema = z.string().regex(/.*/).max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const ListTagsForResourceResultSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: ' The tags of the Elastic Inference Accelerator. ' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResultSchema = z.infer<typeof ListTagsForResourceResultSchema>

export const TagResourceResultSchema = z.object({})

export type TagResourceResultSchema = z.infer<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = z.object({})

export type UntagResourceResultSchema = z.infer<typeof UntagResourceResultSchema>

export const TagKeySchema = z.string().regex(/^\S$/).min(1).max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const AcceleratorIdListSchema = z.array(AcceleratorIdSchema).min(0).max(1000)

export type AcceleratorIdListSchema = z.infer<typeof AcceleratorIdListSchema>

export const AcceleratorTypeNameListSchema = z.array(AcceleratorTypeNameSchema).min(0).max(100)

export type AcceleratorTypeNameListSchema = z.infer<typeof AcceleratorTypeNameListSchema>

export const DescribeAcceleratorOfferingsRequestSchema = z.object({
  locationType: z.intersection(
    LocationTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
      }),
  ),
  acceleratorTypes: z
    .intersection(
      AcceleratorTypeNameListSchema,
      z.any().meta({ description: ' The list of accelerator types to describe. ' }),
    )
    .exactOptional(),
})

export type DescribeAcceleratorOfferingsRequestSchema = z.infer<
  typeof DescribeAcceleratorOfferingsRequestSchema
>

export const DescribeAcceleratorTypesRequestSchema = z.object({})

export type DescribeAcceleratorTypesRequestSchema = z.infer<
  typeof DescribeAcceleratorTypesRequestSchema
>

export const FilterListSchema = z.array(FilterSchema).min(0).max(100)

export type FilterListSchema = z.infer<typeof FilterListSchema>

export const MaxResultsSchema = z.int().min(0).max(100)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const DescribeAcceleratorsRequestSchema = z.object({
  acceleratorIds: z
    .intersection(
      AcceleratorIdListSchema,
      z.any().meta({ description: ' The IDs of the accelerators to describe. ' }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAcceleratorsRequestSchema = z.infer<typeof DescribeAcceleratorsRequestSchema>

export const ResourceARNSchema = z
  .string()
  .regex(
    /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
  )
  .min(1)
  .max(1011)

export type ResourceARNSchema = z.infer<typeof ResourceARNSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: ' The tags to add to the Elastic Inference Accelerator. ' }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>
