import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CreateSavingsPlanResponseSchema,
  CurrencyCodeSchema,
  DeleteQueuedSavingsPlanResponseSchema,
  DescribeSavingsPlanRatesResponseSchema,
  DescribeSavingsPlansOfferingRatesResponseSchema,
  DescribeSavingsPlansOfferingsResponseSchema,
  DescribeSavingsPlansResponseSchema,
  ListTagsForResourceResponseSchema,
  SavingsPlanArnSchema,
  SavingsPlanDescriptionSchema,
  SavingsPlanFilterSchema,
  SavingsPlanIdSchema,
  SavingsPlanOfferingFilterElementSchema,
  SavingsPlanOfferingRateFilterElementSchema,
  SavingsPlanOperationSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanProductTypeSchema,
  SavingsPlanRateFilterSchema,
  SavingsPlanRateOperationSchema,
  SavingsPlanRateServiceCodeSchema,
  SavingsPlanRateUsageTypeSchema,
  SavingsPlanServiceCodeSchema,
  SavingsPlanStateSchema,
  SavingsPlanTypeSchema,
  SavingsPlanUsageTypeSchema,
  SavingsPlansDurationSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UUIDSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  postCreateSavingsPlan: oc
    .route({
      method: 'POST',
      path: '/CreateSavingsPlan',
      description: 'Creates a Savings Plan.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        savingsPlanOfferingId: v.pipe(v.string(), v.description('The ID of the offering.')),
        commitment: v.pipe(
          v.string(),
          v.description(
            'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
          ),
        ),
        upfrontPaymentAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
            ),
          ),
        ),
        purchaseTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('One or more tags.')),
        ),
      }),
    )
    .output(CreateSavingsPlanResponseSchema),
  postDeleteQueuedSavingsPlan: oc
    .route({
      method: 'POST',
      path: '/DeleteQueuedSavingsPlan',
      description: 'Deletes the queued purchase for the specified Savings Plan.',
      successDescription: 'Success',
    })
    .input(
      v.object({ savingsPlanId: v.pipe(v.string(), v.description('The ID of the Savings Plan.')) }),
    )
    .output(DeleteQueuedSavingsPlanResponseSchema),
  postDescribeSavingsPlanRates: oc
    .route({
      method: 'POST',
      path: '/DescribeSavingsPlanRates',
      description: 'Describes the specified Savings Plans rates.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        savingsPlanId: v.pipe(v.string(), v.description('The ID of the Savings Plan.')),
        filters: v.optional(
          v.pipe(v.array(SavingsPlanRateFilterSchema), v.description('The filters.')),
        ),
        nextToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
            v.description('The token for the next page of results.'),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description(
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
            ),
          ),
        ),
      }),
    )
    .output(DescribeSavingsPlanRatesResponseSchema),
  postDescribeSavingsPlans: oc
    .route({
      method: 'POST',
      path: '/DescribeSavingsPlans',
      description: 'Describes the specified Savings Plans.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          savingsPlanArns: v.pipe(
            v.pipe(v.array(SavingsPlanArnSchema), v.maxLength(100)),
            v.description('The Amazon Resource Names (ARN) of the Savings Plans.'),
          ),
          savingsPlanIds: v.pipe(
            v.array(SavingsPlanIdSchema),
            v.description('The IDs of the Savings Plans.'),
          ),
          nextToken: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
            v.description('The token for the next page of results.'),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description(
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
            ),
          ),
          states: v.pipe(v.array(SavingsPlanStateSchema), v.description('The states.')),
          filters: v.pipe(v.array(SavingsPlanFilterSchema), v.description('The filters.')),
        }),
      ),
    )
    .output(DescribeSavingsPlansResponseSchema),
  postDescribeSavingsPlansOfferingRates: oc
    .route({
      method: 'POST',
      path: '/DescribeSavingsPlansOfferingRates',
      description: 'Describes the specified Savings Plans offering rates.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          savingsPlanOfferingIds: v.pipe(
            v.array(UUIDSchema),
            v.description('The IDs of the offerings.'),
          ),
          savingsPlanPaymentOptions: v.pipe(
            v.array(SavingsPlanPaymentOptionSchema),
            v.description('The payment options.'),
          ),
          savingsPlanTypes: v.pipe(
            v.array(SavingsPlanTypeSchema),
            v.description('The plan types.'),
          ),
          products: v.pipe(
            v.array(SavingsPlanProductTypeSchema),
            v.description('The AWS products.'),
          ),
          serviceCodes: v.pipe(
            v.array(SavingsPlanRateServiceCodeSchema),
            v.description('The services.'),
          ),
          usageTypes: v.pipe(
            v.array(SavingsPlanRateUsageTypeSchema),
            v.description('The usage details of the line item in the billing report.'),
          ),
          operations: v.pipe(
            v.array(SavingsPlanRateOperationSchema),
            v.description('The specific AWS operation for the line item in the billing report.'),
          ),
          filters: v.pipe(
            v.array(SavingsPlanOfferingRateFilterElementSchema),
            v.description('The filters.'),
          ),
          nextToken: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
            v.description('The token for the next page of results.'),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
            v.description(
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeSavingsPlansOfferingRatesResponseSchema),
  postDescribeSavingsPlansOfferings: oc
    .route({
      method: 'POST',
      path: '/DescribeSavingsPlansOfferings',
      description: 'Describes the specified Savings Plans offerings.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          offeringIds: v.pipe(v.array(UUIDSchema), v.description('The IDs of the offerings.')),
          paymentOptions: v.pipe(
            v.array(SavingsPlanPaymentOptionSchema),
            v.description('The payment options.'),
          ),
          productType: v.pipe(
            v.picklist(['EC2', 'Fargate', 'Lambda', 'SageMaker']),
            v.description('The product type.'),
          ),
          planTypes: v.pipe(v.array(SavingsPlanTypeSchema), v.description('The plan type.')),
          durations: v.pipe(
            v.array(SavingsPlansDurationSchema),
            v.description('The durations, in seconds.'),
          ),
          currencies: v.pipe(v.array(CurrencyCodeSchema), v.description('The currencies.')),
          descriptions: v.pipe(
            v.array(SavingsPlanDescriptionSchema),
            v.description('The descriptions.'),
          ),
          serviceCodes: v.pipe(
            v.array(SavingsPlanServiceCodeSchema),
            v.description('The services.'),
          ),
          usageTypes: v.pipe(
            v.array(SavingsPlanUsageTypeSchema),
            v.description('The usage details of the line item in the billing report.'),
          ),
          operations: v.pipe(
            v.array(SavingsPlanOperationSchema),
            v.description('The specific AWS operation for the line item in the billing report.'),
          ),
          filters: v.pipe(
            v.array(SavingsPlanOfferingFilterElementSchema),
            v.description('The filters.'),
          ),
          nextToken: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
            v.description('The token for the next page of results.'),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
            v.description(
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeSavingsPlansOfferingsResponseSchema),
  postListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/ListTagsForResource',
      description: 'Lists the tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
            ),
          ),
          v.description('The Amazon Resource Name (ARN) of the resource.'),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagResource: oc
    .route({
      method: 'POST',
      path: '/TagResource',
      description: 'Adds the specified tags to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
            ),
          ),
          v.description('The Amazon Resource Name (ARN) of the resource.'),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postUntagResource: oc
    .route({
      method: 'POST',
      path: '/UntagResource',
      description: 'Removes the specified tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
            ),
          ),
          v.description('The Amazon Resource Name (ARN) of the resource.'),
        ),
        tagKeys: v.pipe(v.array(TagKeySchema), v.description('The tag keys.')),
      }),
    )
    .output(UntagResourceResponseSchema),
}
