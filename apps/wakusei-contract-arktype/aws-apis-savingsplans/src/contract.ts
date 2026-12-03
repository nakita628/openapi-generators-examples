import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        savingsPlanOfferingId: type('string').describe('The ID of the offering.'),
        commitment: type('string').describe(
          'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
        ),
        'upfrontPaymentAmount?': type('string').describe(
          'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
        ),
        'purchaseTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
        ),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
        'tags?': type({ '[string]': TagValueSchema }).describe('One or more tags.'),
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
    .input(type({ savingsPlanId: type('string').describe('The ID of the Savings Plan.') }))
    .output(DeleteQueuedSavingsPlanResponseSchema),
  postDescribeSavingsPlanRates: oc
    .route({
      method: 'POST',
      path: '/DescribeSavingsPlanRates',
      description: 'Describes the specified Savings Plans rates.',
      successDescription: 'Success',
    })
    .input(
      type({
        savingsPlanId: type('string').describe('The ID of the Savings Plan.'),
        'filters?': type(SavingsPlanRateFilterSchema).array().describe('The filters.'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9\/=\+]+$/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The token for the next page of results.'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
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
      type({
        'savingsPlanArns?': type(type(SavingsPlanArnSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('The Amazon Resource Names (ARN) of the Savings Plans.'),
        'savingsPlanIds?': type(SavingsPlanIdSchema)
          .array()
          .describe('The IDs of the Savings Plans.'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9\/=\+]+$/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The token for the next page of results.'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
        'states?': type(SavingsPlanStateSchema).array().describe('The states.'),
        'filters?': type(SavingsPlanFilterSchema).array().describe('The filters.'),
      }),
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
      type({
        'savingsPlanOfferingIds?': type(UUIDSchema).array().describe('The IDs of the offerings.'),
        'savingsPlanPaymentOptions?': type(SavingsPlanPaymentOptionSchema)
          .array()
          .describe('The payment options.'),
        'savingsPlanTypes?': type(SavingsPlanTypeSchema).array().describe('The plan types.'),
        'products?': type(SavingsPlanProductTypeSchema).array().describe('The AWS products.'),
        'serviceCodes?': type(SavingsPlanRateServiceCodeSchema).array().describe('The services.'),
        'usageTypes?': type(SavingsPlanRateUsageTypeSchema)
          .array()
          .describe('The usage details of the line item in the billing report.'),
        'operations?': type(SavingsPlanRateOperationSchema)
          .array()
          .describe('The specific AWS operation for the line item in the billing report.'),
        'filters?': type(SavingsPlanOfferingRateFilterElementSchema)
          .array()
          .describe('The filters.'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9\/=\+]+$/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The token for the next page of results.'),
        'maxResults?': type('number.integer >= 0 & number.integer <= 1000').describe(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      }),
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
      type({
        'offeringIds?': type(UUIDSchema).array().describe('The IDs of the offerings.'),
        'paymentOptions?': type(SavingsPlanPaymentOptionSchema)
          .array()
          .describe('The payment options.'),
        'productType?': type("'EC2' | 'Fargate' | 'Lambda' | 'SageMaker'").describe(
          'The product type.',
        ),
        'planTypes?': type(SavingsPlanTypeSchema).array().describe('The plan type.'),
        'durations?': type(SavingsPlansDurationSchema)
          .array()
          .describe('The durations, in seconds.'),
        'currencies?': type(CurrencyCodeSchema).array().describe('The currencies.'),
        'descriptions?': type(SavingsPlanDescriptionSchema).array().describe('The descriptions.'),
        'serviceCodes?': type(SavingsPlanServiceCodeSchema).array().describe('The services.'),
        'usageTypes?': type(SavingsPlanUsageTypeSchema)
          .array()
          .describe('The usage details of the line item in the billing report.'),
        'operations?': type(SavingsPlanOperationSchema)
          .array()
          .describe('The specific AWS operation for the line item in the billing report.'),
        'filters?': type(SavingsPlanOfferingFilterElementSchema).array().describe('The filters.'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9\/=\+]+$/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The token for the next page of results.'),
        'maxResults?': type('number.integer >= 0 & number.integer <= 1000').describe(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      }),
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
      type({
        resourceArn: type('string')
          .and(
            /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
          )
          .describe('The Amazon Resource Name (ARN) of the resource.'),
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
      type({
        resourceArn: type('string')
          .and(
            /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
          )
          .describe('The Amazon Resource Name (ARN) of the resource.'),
        tags: type({ '[string]': TagValueSchema }).describe(
          'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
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
      type({
        resourceArn: type('string')
          .and(
            /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
          )
          .describe('The Amazon Resource Name (ARN) of the resource.'),
        tagKeys: type(TagKeySchema).array().describe('The tag keys.'),
      }),
    )
    .output(UntagResourceResponseSchema),
}
