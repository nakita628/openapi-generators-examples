import * as v from 'valibot'

export const SavingsPlanIdSchema = v.string()

export type SavingsPlanIdSchema = v.InferOutput<typeof SavingsPlanIdSchema>

export const CreateSavingsPlanResponseSchema = v.partial(
  v.object({
    savingsPlanId: v.intersect([
      SavingsPlanIdSchema,
      v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
    ]),
  }),
)

export type CreateSavingsPlanResponseSchema = v.InferOutput<typeof CreateSavingsPlanResponseSchema>

export const TagValueSchema = v.string()

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerExceptionSchema = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededExceptionSchema = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const DeleteQueuedSavingsPlanResponseSchema = v.partial(v.object({}))

export type DeleteQueuedSavingsPlanResponseSchema = v.InferOutput<
  typeof DeleteQueuedSavingsPlanResponseSchema
>

export const AmountSchema = v.string()

export type AmountSchema = v.InferOutput<typeof AmountSchema>

export const CurrencyCodeSchema = v.picklist(['CNY', 'USD'])

export type CurrencyCodeSchema = v.InferOutput<typeof CurrencyCodeSchema>

export const SavingsPlanRateUnitSchema = v.picklist(['Hrs', 'Lambda-GB-Second', 'Request'])

export type SavingsPlanRateUnitSchema = v.InferOutput<typeof SavingsPlanRateUnitSchema>

export const SavingsPlanProductTypeSchema = v.picklist(['EC2', 'Fargate', 'Lambda', 'SageMaker'])

export type SavingsPlanProductTypeSchema = v.InferOutput<typeof SavingsPlanProductTypeSchema>

export const SavingsPlanRateServiceCodeSchema = v.picklist([
  'AmazonEC2',
  'AmazonECS',
  'AmazonEKS',
  'AWSLambda',
  'AmazonSageMaker',
])

export type SavingsPlanRateServiceCodeSchema = v.InferOutput<
  typeof SavingsPlanRateServiceCodeSchema
>

export const SavingsPlanRateUsageTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.:-]+$/),
  v.maxCodePoints(255),
)

export type SavingsPlanRateUsageTypeSchema = v.InferOutput<typeof SavingsPlanRateUsageTypeSchema>

export const SavingsPlanRateOperationSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.:-]*$/),
  v.maxCodePoints(255),
)

export type SavingsPlanRateOperationSchema = v.InferOutput<typeof SavingsPlanRateOperationSchema>

export const SavingsPlanRateSchema = v.pipe(
  v.partial(
    v.object({
      rate: v.intersect([AmountSchema, v.pipe(v.any(), v.description('The rate.'))]),
      currency: v.intersect([CurrencyCodeSchema, v.pipe(v.any(), v.description('The currency.'))]),
      unit: v.intersect([SavingsPlanRateUnitSchema, v.pipe(v.any(), v.description('The unit.'))]),
      productType: v.intersect([
        SavingsPlanProductTypeSchema,
        v.pipe(v.any(), v.description('The product type.')),
      ]),
      serviceCode: v.intersect([
        SavingsPlanRateServiceCodeSchema,
        v.pipe(v.any(), v.description('The service.')),
      ]),
      usageType: v.intersect([
        SavingsPlanRateUsageTypeSchema,
        v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
      ]),
      operation: v.intersect([
        SavingsPlanRateOperationSchema,
        v.pipe(
          v.any(),
          v.description('The specific AWS operation for the line item in the billing report.'),
        ),
      ]),
      properties: v.pipe(v.any(), v.description('The properties.')),
    }),
  ),
  v.description('Information about a Savings Plan rate.'),
)

export type SavingsPlanRateSchema = v.InferOutput<typeof SavingsPlanRateSchema>

export const SavingsPlanRateListSchema = v.array(SavingsPlanRateSchema)

export type SavingsPlanRateListSchema = v.InferOutput<typeof SavingsPlanRateListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9\/=\+]+$/),
  v.maxCodePoints(1024),
)

export type PaginationTokenSchema = v.InferOutput<typeof PaginationTokenSchema>

export const DescribeSavingsPlanRatesResponseSchema = v.partial(
  v.object({
    savingsPlanId: v.intersect([
      SavingsPlanIdSchema,
      v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
    ]),
    searchResults: v.intersect([
      SavingsPlanRateListSchema,
      v.pipe(v.any(), v.description('Information about the Savings Plans rates.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlanRatesResponseSchema = v.InferOutput<
  typeof DescribeSavingsPlanRatesResponseSchema
>

export const SavingsPlanRateFilterNameSchema = v.picklist([
  'region',
  'instanceType',
  'productDescription',
  'tenancy',
  'productType',
  'serviceCode',
  'usageType',
  'operation',
])

export type SavingsPlanRateFilterNameSchema = v.InferOutput<typeof SavingsPlanRateFilterNameSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const ListOfStringsSchema = v.array(StringSchema)

export type ListOfStringsSchema = v.InferOutput<typeof ListOfStringsSchema>

export const SavingsPlanRateFilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanRateFilterNameSchema,
        v.pipe(v.any(), v.description('The filter name.')),
      ]),
      values: v.intersect([
        ListOfStringsSchema,
        v.pipe(v.any(), v.description('The filter values.')),
      ]),
    }),
  ),
  v.description('Information about a filter.'),
)

export type SavingsPlanRateFilterSchema = v.InferOutput<typeof SavingsPlanRateFilterSchema>

export const SavingsPlanOfferingIdSchema = v.string()

export type SavingsPlanOfferingIdSchema = v.InferOutput<typeof SavingsPlanOfferingIdSchema>

export const SavingsPlanArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
  ),
)

export type SavingsPlanArnSchema = v.InferOutput<typeof SavingsPlanArnSchema>

export const SavingsPlanStateSchema = v.picklist([
  'payment-pending',
  'payment-failed',
  'active',
  'retired',
  'queued',
  'queued-deleted',
])

export type SavingsPlanStateSchema = v.InferOutput<typeof SavingsPlanStateSchema>

export const RegionSchema = v.string()

export type RegionSchema = v.InferOutput<typeof RegionSchema>

export const EC2InstanceFamilySchema = v.string()

export type EC2InstanceFamilySchema = v.InferOutput<typeof EC2InstanceFamilySchema>

export const SavingsPlanTypeSchema = v.picklist(['Compute', 'EC2Instance', 'SageMaker'])

export type SavingsPlanTypeSchema = v.InferOutput<typeof SavingsPlanTypeSchema>

export const SavingsPlanPaymentOptionSchema = v.picklist([
  'All Upfront',
  'Partial Upfront',
  'No Upfront',
])

export type SavingsPlanPaymentOptionSchema = v.InferOutput<typeof SavingsPlanPaymentOptionSchema>

export const SavingsPlanProductTypeListSchema = v.array(SavingsPlanProductTypeSchema)

export type SavingsPlanProductTypeListSchema = v.InferOutput<
  typeof SavingsPlanProductTypeListSchema
>

export const TermDurationInSecondsSchema = v.pipe(v.number(), v.integer())

export type TermDurationInSecondsSchema = v.InferOutput<typeof TermDurationInSecondsSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMapSchema = v.InferOutput<typeof TagMapSchema>

export const SavingsPlanSchema = v.pipe(
  v.partial(
    v.object({
      offeringId: v.intersect([
        SavingsPlanOfferingIdSchema,
        v.pipe(v.any(), v.description('The ID of the offering.')),
      ]),
      savingsPlanId: v.intersect([
        SavingsPlanIdSchema,
        v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
      ]),
      savingsPlanArn: v.intersect([
        SavingsPlanArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Savings Plan.')),
      ]),
      description: v.intersect([StringSchema, v.pipe(v.any(), v.description('The description.'))]),
      start: v.intersect([StringSchema, v.pipe(v.any(), v.description('The start time.'))]),
      end: v.intersect([StringSchema, v.pipe(v.any(), v.description('The end time.'))]),
      state: v.intersect([SavingsPlanStateSchema, v.pipe(v.any(), v.description('The state.'))]),
      region: v.intersect([RegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
      ec2InstanceFamily: v.intersect([
        EC2InstanceFamilySchema,
        v.pipe(v.any(), v.description('The EC2 instance family.')),
      ]),
      savingsPlanType: v.intersect([
        SavingsPlanTypeSchema,
        v.pipe(v.any(), v.description('The plan type.')),
      ]),
      paymentOption: v.intersect([
        SavingsPlanPaymentOptionSchema,
        v.pipe(v.any(), v.description('The payment option.')),
      ]),
      productTypes: v.intersect([
        SavingsPlanProductTypeListSchema,
        v.pipe(v.any(), v.description('The product types.')),
      ]),
      currency: v.intersect([CurrencyCodeSchema, v.pipe(v.any(), v.description('The currency.'))]),
      commitment: v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The hourly commitment, in USD.')),
      ]),
      upfrontPaymentAmount: v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The up-front payment amount.')),
      ]),
      recurringPaymentAmount: v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The recurring payment amount.')),
      ]),
      termDurationInSeconds: v.intersect([
        TermDurationInSecondsSchema,
        v.pipe(v.any(), v.description('The duration of the term, in seconds.')),
      ]),
      tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
    }),
  ),
  v.description('Information about a Savings Plan.'),
)

export type SavingsPlanSchema = v.InferOutput<typeof SavingsPlanSchema>

export const SavingsPlanListSchema = v.array(SavingsPlanSchema)

export type SavingsPlanListSchema = v.InferOutput<typeof SavingsPlanListSchema>

export const DescribeSavingsPlansResponseSchema = v.partial(
  v.object({
    savingsPlans: v.intersect([
      SavingsPlanListSchema,
      v.pipe(v.any(), v.description('Information about the Savings Plans.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansResponseSchema = v.InferOutput<
  typeof DescribeSavingsPlansResponseSchema
>

export const SavingsPlansFilterNameSchema = v.picklist([
  'region',
  'ec2-instance-family',
  'commitment',
  'upfront',
  'term',
  'savings-plan-type',
  'payment-option',
  'start',
  'end',
])

export type SavingsPlansFilterNameSchema = v.InferOutput<typeof SavingsPlansFilterNameSchema>

export const SavingsPlanFilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlansFilterNameSchema,
        v.pipe(v.any(), v.description('The filter name.')),
      ]),
      values: v.intersect([
        ListOfStringsSchema,
        v.pipe(v.any(), v.description('The filter value.')),
      ]),
    }),
  ),
  v.description('Information about a filter.'),
)

export type SavingsPlanFilterSchema = v.InferOutput<typeof SavingsPlanFilterSchema>

export const UUIDSchema = v.pipe(v.string(), v.regex(/[a-f0-9]+(-[a-f0-9]+)*/))

export type UUIDSchema = v.InferOutput<typeof UUIDSchema>

export const SavingsPlansDurationSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type SavingsPlansDurationSchema = v.InferOutput<typeof SavingsPlansDurationSchema>

export const SavingsPlanDescriptionSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\- ]+$/))

export type SavingsPlanDescriptionSchema = v.InferOutput<typeof SavingsPlanDescriptionSchema>

export const ParentSavingsPlanOfferingSchema = v.pipe(
  v.partial(
    v.object({
      offeringId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The ID of the offering.')),
      ]),
      paymentOption: v.intersect([
        SavingsPlanPaymentOptionSchema,
        v.pipe(v.any(), v.description('The payment option.')),
      ]),
      planType: v.intersect([
        SavingsPlanTypeSchema,
        v.pipe(v.any(), v.description('The plan type.')),
      ]),
      durationSeconds: v.intersect([
        SavingsPlansDurationSchema,
        v.pipe(v.any(), v.description('The duration, in seconds.')),
      ]),
      currency: v.intersect([CurrencyCodeSchema, v.pipe(v.any(), v.description('The currency.'))]),
      planDescription: v.intersect([
        SavingsPlanDescriptionSchema,
        v.pipe(v.any(), v.description('The description.')),
      ]),
    }),
  ),
  v.description('Information about a Savings Plan offering.'),
)

export type ParentSavingsPlanOfferingSchema = v.InferOutput<typeof ParentSavingsPlanOfferingSchema>

export const SavingsPlanRatePricePerUnitSchema = v.string()

export type SavingsPlanRatePricePerUnitSchema = v.InferOutput<
  typeof SavingsPlanRatePricePerUnitSchema
>

export const SavingsPlanOfferingRateSchema = v.pipe(
  v.partial(
    v.object({
      savingsPlanOffering: v.intersect([
        ParentSavingsPlanOfferingSchema,
        v.pipe(v.any(), v.description('The Savings Plan offering.')),
      ]),
      rate: v.intersect([
        SavingsPlanRatePricePerUnitSchema,
        v.pipe(v.any(), v.description('The Savings Plan rate.')),
      ]),
      unit: v.intersect([SavingsPlanRateUnitSchema, v.pipe(v.any(), v.description('The unit.'))]),
      productType: v.intersect([
        SavingsPlanProductTypeSchema,
        v.pipe(v.any(), v.description('The product type.')),
      ]),
      serviceCode: v.intersect([
        SavingsPlanRateServiceCodeSchema,
        v.pipe(v.any(), v.description('The service.')),
      ]),
      usageType: v.intersect([
        SavingsPlanRateUsageTypeSchema,
        v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
      ]),
      operation: v.intersect([
        SavingsPlanRateOperationSchema,
        v.pipe(
          v.any(),
          v.description('The specific AWS operation for the line item in the billing report.'),
        ),
      ]),
      properties: v.pipe(v.any(), v.description('The properties.')),
    }),
  ),
  v.description('Information about a Savings Plan offering rate.'),
)

export type SavingsPlanOfferingRateSchema = v.InferOutput<typeof SavingsPlanOfferingRateSchema>

export const SavingsPlanOfferingRatesListSchema = v.array(SavingsPlanOfferingRateSchema)

export type SavingsPlanOfferingRatesListSchema = v.InferOutput<
  typeof SavingsPlanOfferingRatesListSchema
>

export const DescribeSavingsPlansOfferingRatesResponseSchema = v.partial(
  v.object({
    searchResults: v.intersect([
      SavingsPlanOfferingRatesListSchema,
      v.pipe(v.any(), v.description('Information about the Savings Plans offering rates.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansOfferingRatesResponseSchema = v.InferOutput<
  typeof DescribeSavingsPlansOfferingRatesResponseSchema
>

export const SavingsPlanRateFilterAttributeSchema = v.picklist([
  'region',
  'instanceFamily',
  'instanceType',
  'productDescription',
  'tenancy',
  'productId',
])

export type SavingsPlanRateFilterAttributeSchema = v.InferOutput<
  typeof SavingsPlanRateFilterAttributeSchema
>

export const JsonSafeFilterValueStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.\:\-\(\)]+$/),
)

export type JsonSafeFilterValueStringSchema = v.InferOutput<typeof JsonSafeFilterValueStringSchema>

export const FilterValuesListSchema = v.array(JsonSafeFilterValueStringSchema)

export type FilterValuesListSchema = v.InferOutput<typeof FilterValuesListSchema>

export const SavingsPlanOfferingRateFilterElementSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanRateFilterAttributeSchema,
        v.pipe(v.any(), v.description('The filter name.')),
      ]),
      values: v.intersect([
        FilterValuesListSchema,
        v.pipe(v.any(), v.description('The filter values.')),
      ]),
    }),
  ),
  v.description('Information about a filter.'),
)

export type SavingsPlanOfferingRateFilterElementSchema = v.InferOutput<
  typeof SavingsPlanOfferingRateFilterElementSchema
>

export const SavingsPlanServiceCodeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z]+$/),
  v.maxCodePoints(255),
)

export type SavingsPlanServiceCodeSchema = v.InferOutput<typeof SavingsPlanServiceCodeSchema>

export const SavingsPlanUsageTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.:-]+$/),
  v.maxCodePoints(255),
)

export type SavingsPlanUsageTypeSchema = v.InferOutput<typeof SavingsPlanUsageTypeSchema>

export const SavingsPlanOperationSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.:-]*$/),
  v.maxCodePoints(255),
)

export type SavingsPlanOperationSchema = v.InferOutput<typeof SavingsPlanOperationSchema>

export const SavingsPlanOfferingSchema = v.pipe(
  v.partial(
    v.object({
      offeringId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The ID of the offering.')),
      ]),
      productTypes: v.intersect([
        SavingsPlanProductTypeListSchema,
        v.pipe(v.any(), v.description('The product type.')),
      ]),
      planType: v.intersect([
        SavingsPlanTypeSchema,
        v.pipe(v.any(), v.description('The plan type.')),
      ]),
      description: v.intersect([
        SavingsPlanDescriptionSchema,
        v.pipe(v.any(), v.description('The description.')),
      ]),
      paymentOption: v.intersect([
        SavingsPlanPaymentOptionSchema,
        v.pipe(v.any(), v.description('The payment option.')),
      ]),
      durationSeconds: v.intersect([
        SavingsPlansDurationSchema,
        v.pipe(v.any(), v.description('The duration, in seconds.')),
      ]),
      currency: v.intersect([CurrencyCodeSchema, v.pipe(v.any(), v.description('The currency.'))]),
      serviceCode: v.intersect([
        SavingsPlanServiceCodeSchema,
        v.pipe(v.any(), v.description('The service.')),
      ]),
      usageType: v.intersect([
        SavingsPlanUsageTypeSchema,
        v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
      ]),
      operation: v.intersect([
        SavingsPlanOperationSchema,
        v.pipe(
          v.any(),
          v.description('The specific AWS operation for the line item in the billing report.'),
        ),
      ]),
      properties: v.pipe(v.any(), v.description('The properties.')),
    }),
  ),
  v.description('Information about a Savings Plan offering.'),
)

export type SavingsPlanOfferingSchema = v.InferOutput<typeof SavingsPlanOfferingSchema>

export const SavingsPlanOfferingsListSchema = v.array(SavingsPlanOfferingSchema)

export type SavingsPlanOfferingsListSchema = v.InferOutput<typeof SavingsPlanOfferingsListSchema>

export const DescribeSavingsPlansOfferingsResponseSchema = v.partial(
  v.object({
    searchResults: v.intersect([
      SavingsPlanOfferingsListSchema,
      v.pipe(v.any(), v.description('Information about the Savings Plans offerings.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansOfferingsResponseSchema = v.InferOutput<
  typeof DescribeSavingsPlansOfferingsResponseSchema
>

export const SavingsPlanOfferingFilterAttributeSchema = v.picklist(['region', 'instanceFamily'])

export type SavingsPlanOfferingFilterAttributeSchema = v.InferOutput<
  typeof SavingsPlanOfferingFilterAttributeSchema
>

export const SavingsPlanOfferingFilterElementSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanOfferingFilterAttributeSchema,
        v.pipe(v.any(), v.description('The filter name.')),
      ]),
      values: v.intersect([
        FilterValuesListSchema,
        v.pipe(v.any(), v.description('The filter values.')),
      ]),
    }),
  ),
  v.description('Information about a filter.'),
)

export type SavingsPlanOfferingFilterElementSchema = v.InferOutput<
  typeof SavingsPlanOfferingFilterElementSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Information about the tags.')),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.string()

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const ClientTokenSchema = v.string()

export type ClientTokenSchema = v.InferOutput<typeof ClientTokenSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTimeSchema = v.InferOutput<typeof DateTimeSchema>

export const CreateSavingsPlanRequestSchema = v.object({
  savingsPlanOfferingId: v.intersect([
    SavingsPlanOfferingIdSchema,
    v.pipe(v.any(), v.description('The ID of the offering.')),
  ]),
  commitment: v.intersect([
    AmountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
      ),
    ),
  ]),
  upfrontPaymentAmount: v.optional(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
        ),
      ),
    ]),
  ),
  purchaseTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
  ),
})

export type CreateSavingsPlanRequestSchema = v.InferOutput<typeof CreateSavingsPlanRequestSchema>

export const CurrencyListSchema = v.array(CurrencyCodeSchema)

export type CurrencyListSchema = v.InferOutput<typeof CurrencyListSchema>

export const DeleteQueuedSavingsPlanRequestSchema = v.object({
  savingsPlanId: v.intersect([
    SavingsPlanIdSchema,
    v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
  ]),
})

export type DeleteQueuedSavingsPlanRequestSchema = v.InferOutput<
  typeof DeleteQueuedSavingsPlanRequestSchema
>

export const SavingsPlanRateFilterListSchema = v.array(SavingsPlanRateFilterSchema)

export type SavingsPlanRateFilterListSchema = v.InferOutput<typeof SavingsPlanRateFilterListSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const DescribeSavingsPlanRatesRequestSchema = v.object({
  savingsPlanId: v.intersect([
    SavingsPlanIdSchema,
    v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
  ]),
  filters: v.optional(
    v.intersect([SavingsPlanRateFilterListSchema, v.pipe(v.any(), v.description('The filters.'))]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    ]),
  ),
})

export type DescribeSavingsPlanRatesRequestSchema = v.InferOutput<
  typeof DescribeSavingsPlanRatesRequestSchema
>

export const UUIDsSchema = v.array(UUIDSchema)

export type UUIDsSchema = v.InferOutput<typeof UUIDsSchema>

export const SavingsPlanPaymentOptionListSchema = v.array(SavingsPlanPaymentOptionSchema)

export type SavingsPlanPaymentOptionListSchema = v.InferOutput<
  typeof SavingsPlanPaymentOptionListSchema
>

export const SavingsPlanTypeListSchema = v.array(SavingsPlanTypeSchema)

export type SavingsPlanTypeListSchema = v.InferOutput<typeof SavingsPlanTypeListSchema>

export const SavingsPlanRateServiceCodeListSchema = v.array(SavingsPlanRateServiceCodeSchema)

export type SavingsPlanRateServiceCodeListSchema = v.InferOutput<
  typeof SavingsPlanRateServiceCodeListSchema
>

export const SavingsPlanRateUsageTypeListSchema = v.array(SavingsPlanRateUsageTypeSchema)

export type SavingsPlanRateUsageTypeListSchema = v.InferOutput<
  typeof SavingsPlanRateUsageTypeListSchema
>

export const SavingsPlanRateOperationListSchema = v.array(SavingsPlanRateOperationSchema)

export type SavingsPlanRateOperationListSchema = v.InferOutput<
  typeof SavingsPlanRateOperationListSchema
>

export const SavingsPlanOfferingRateFiltersListSchema = v.array(
  SavingsPlanOfferingRateFilterElementSchema,
)

export type SavingsPlanOfferingRateFiltersListSchema = v.InferOutput<
  typeof SavingsPlanOfferingRateFiltersListSchema
>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))

export type PageSizeSchema = v.InferOutput<typeof PageSizeSchema>

export const DescribeSavingsPlansOfferingRatesRequestSchema = v.partial(
  v.object({
    savingsPlanOfferingIds: v.intersect([
      UUIDsSchema,
      v.pipe(v.any(), v.description('The IDs of the offerings.')),
    ]),
    savingsPlanPaymentOptions: v.intersect([
      SavingsPlanPaymentOptionListSchema,
      v.pipe(v.any(), v.description('The payment options.')),
    ]),
    savingsPlanTypes: v.intersect([
      SavingsPlanTypeListSchema,
      v.pipe(v.any(), v.description('The plan types.')),
    ]),
    products: v.intersect([
      SavingsPlanProductTypeListSchema,
      v.pipe(v.any(), v.description('The AWS products.')),
    ]),
    serviceCodes: v.intersect([
      SavingsPlanRateServiceCodeListSchema,
      v.pipe(v.any(), v.description('The services.')),
    ]),
    usageTypes: v.intersect([
      SavingsPlanRateUsageTypeListSchema,
      v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
    ]),
    operations: v.intersect([
      SavingsPlanRateOperationListSchema,
      v.pipe(
        v.any(),
        v.description('The specific AWS operation for the line item in the billing report.'),
      ),
    ]),
    filters: v.intersect([
      SavingsPlanOfferingRateFiltersListSchema,
      v.pipe(v.any(), v.description('The filters.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansOfferingRatesRequestSchema = v.InferOutput<
  typeof DescribeSavingsPlansOfferingRatesRequestSchema
>

export const DurationsListSchema = v.array(SavingsPlansDurationSchema)

export type DurationsListSchema = v.InferOutput<typeof DurationsListSchema>

export const SavingsPlanDescriptionsListSchema = v.array(SavingsPlanDescriptionSchema)

export type SavingsPlanDescriptionsListSchema = v.InferOutput<
  typeof SavingsPlanDescriptionsListSchema
>

export const SavingsPlanServiceCodeListSchema = v.array(SavingsPlanServiceCodeSchema)

export type SavingsPlanServiceCodeListSchema = v.InferOutput<
  typeof SavingsPlanServiceCodeListSchema
>

export const SavingsPlanUsageTypeListSchema = v.array(SavingsPlanUsageTypeSchema)

export type SavingsPlanUsageTypeListSchema = v.InferOutput<typeof SavingsPlanUsageTypeListSchema>

export const SavingsPlanOperationListSchema = v.array(SavingsPlanOperationSchema)

export type SavingsPlanOperationListSchema = v.InferOutput<typeof SavingsPlanOperationListSchema>

export const SavingsPlanOfferingFiltersListSchema = v.array(SavingsPlanOfferingFilterElementSchema)

export type SavingsPlanOfferingFiltersListSchema = v.InferOutput<
  typeof SavingsPlanOfferingFiltersListSchema
>

export const DescribeSavingsPlansOfferingsRequestSchema = v.partial(
  v.object({
    offeringIds: v.intersect([
      UUIDsSchema,
      v.pipe(v.any(), v.description('The IDs of the offerings.')),
    ]),
    paymentOptions: v.intersect([
      SavingsPlanPaymentOptionListSchema,
      v.pipe(v.any(), v.description('The payment options.')),
    ]),
    productType: v.intersect([
      SavingsPlanProductTypeSchema,
      v.pipe(v.any(), v.description('The product type.')),
    ]),
    planTypes: v.intersect([
      SavingsPlanTypeListSchema,
      v.pipe(v.any(), v.description('The plan type.')),
    ]),
    durations: v.intersect([
      DurationsListSchema,
      v.pipe(v.any(), v.description('The durations, in seconds.')),
    ]),
    currencies: v.intersect([
      CurrencyListSchema,
      v.pipe(v.any(), v.description('The currencies.')),
    ]),
    descriptions: v.intersect([
      SavingsPlanDescriptionsListSchema,
      v.pipe(v.any(), v.description('The descriptions.')),
    ]),
    serviceCodes: v.intersect([
      SavingsPlanServiceCodeListSchema,
      v.pipe(v.any(), v.description('The services.')),
    ]),
    usageTypes: v.intersect([
      SavingsPlanUsageTypeListSchema,
      v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
    ]),
    operations: v.intersect([
      SavingsPlanOperationListSchema,
      v.pipe(
        v.any(),
        v.description('The specific AWS operation for the line item in the billing report.'),
      ),
    ]),
    filters: v.intersect([
      SavingsPlanOfferingFiltersListSchema,
      v.pipe(v.any(), v.description('The filters.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansOfferingsRequestSchema = v.InferOutput<
  typeof DescribeSavingsPlansOfferingsRequestSchema
>

export const SavingsPlanArnListSchema = v.pipe(v.array(SavingsPlanArnSchema), v.maxLength(100))

export type SavingsPlanArnListSchema = v.InferOutput<typeof SavingsPlanArnListSchema>

export const SavingsPlanIdListSchema = v.array(SavingsPlanIdSchema)

export type SavingsPlanIdListSchema = v.InferOutput<typeof SavingsPlanIdListSchema>

export const SavingsPlanStateListSchema = v.array(SavingsPlanStateSchema)

export type SavingsPlanStateListSchema = v.InferOutput<typeof SavingsPlanStateListSchema>

export const SavingsPlanFilterListSchema = v.array(SavingsPlanFilterSchema)

export type SavingsPlanFilterListSchema = v.InferOutput<typeof SavingsPlanFilterListSchema>

export const DescribeSavingsPlansRequestSchema = v.partial(
  v.object({
    savingsPlanArns: v.intersect([
      SavingsPlanArnListSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Names (ARN) of the Savings Plans.')),
    ]),
    savingsPlanIds: v.intersect([
      SavingsPlanIdListSchema,
      v.pipe(v.any(), v.description('The IDs of the Savings Plans.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    ]),
    states: v.intersect([
      SavingsPlanStateListSchema,
      v.pipe(v.any(), v.description('The states.')),
    ]),
    filters: v.intersect([
      SavingsPlanFilterListSchema,
      v.pipe(v.any(), v.description('The filters.')),
    ]),
  }),
)

export type DescribeSavingsPlansRequestSchema = v.InferOutput<
  typeof DescribeSavingsPlansRequestSchema
>

export const ListTagsForResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    SavingsPlanArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
})

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const SavingsPlanOfferingPropertyKeySchema = v.picklist(['region', 'instanceFamily'])

export type SavingsPlanOfferingPropertyKeySchema = v.InferOutput<
  typeof SavingsPlanOfferingPropertyKeySchema
>

export const SavingsPlanOfferingPropertySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanOfferingPropertyKeySchema,
        v.pipe(v.any(), v.description('The property name.')),
      ]),
      value: v.intersect([
        JsonSafeFilterValueStringSchema,
        v.pipe(v.any(), v.description('The property value.')),
      ]),
    }),
  ),
  v.description('Information about a property.'),
)

export type SavingsPlanOfferingPropertySchema = v.InferOutput<
  typeof SavingsPlanOfferingPropertySchema
>

export const SavingsPlanOfferingPropertyListSchema = v.array(SavingsPlanOfferingPropertySchema)

export type SavingsPlanOfferingPropertyListSchema = v.InferOutput<
  typeof SavingsPlanOfferingPropertyListSchema
>

export const SavingsPlanOfferingRatePropertySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        JsonSafeFilterValueStringSchema,
        v.pipe(v.any(), v.description('The property name.')),
      ]),
      value: v.intersect([
        JsonSafeFilterValueStringSchema,
        v.pipe(v.any(), v.description('The property value.')),
      ]),
    }),
  ),
  v.description('Information about a property.'),
)

export type SavingsPlanOfferingRatePropertySchema = v.InferOutput<
  typeof SavingsPlanOfferingRatePropertySchema
>

export const SavingsPlanOfferingRatePropertyListSchema = v.array(
  SavingsPlanOfferingRatePropertySchema,
)

export type SavingsPlanOfferingRatePropertyListSchema = v.InferOutput<
  typeof SavingsPlanOfferingRatePropertyListSchema
>

export const SavingsPlanRatePropertyKeySchema = v.picklist([
  'region',
  'instanceType',
  'instanceFamily',
  'productDescription',
  'tenancy',
])

export type SavingsPlanRatePropertyKeySchema = v.InferOutput<
  typeof SavingsPlanRatePropertyKeySchema
>

export const SavingsPlanRatePropertySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanRatePropertyKeySchema,
        v.pipe(v.any(), v.description('The property name.')),
      ]),
      value: v.intersect([
        JsonSafeFilterValueStringSchema,
        v.pipe(v.any(), v.description('The property value.')),
      ]),
    }),
  ),
  v.description('Information about a property.'),
)

export type SavingsPlanRatePropertySchema = v.InferOutput<typeof SavingsPlanRatePropertySchema>

export const SavingsPlanRatePropertyListSchema = v.array(SavingsPlanRatePropertySchema)

export type SavingsPlanRatePropertyListSchema = v.InferOutput<
  typeof SavingsPlanRatePropertyListSchema
>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    SavingsPlanArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    ),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    SavingsPlanArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  tagKeys: v.intersect([TagKeyListSchema, v.pipe(v.any(), v.description('The tag keys.'))]),
})

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>
