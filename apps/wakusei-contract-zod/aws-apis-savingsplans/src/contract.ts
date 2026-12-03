import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        savingsPlanOfferingId: z.string().meta({ description: 'The ID of the offering.' }),
        commitment: z
          .string()
          .meta({
            description:
              'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
          }),
        upfrontPaymentAmount: z
          .string()
          .meta({
            description:
              'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
          })
          .exactOptional(),
        purchaseTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'One or more tags.' })
          .exactOptional(),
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
      z.object({ savingsPlanId: z.string().meta({ description: 'The ID of the Savings Plan.' }) }),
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
      z.object({
        savingsPlanId: z.string().meta({ description: 'The ID of the Savings Plan.' }),
        filters: z
          .array(SavingsPlanRateFilterSchema)
          .meta({ description: 'The filters.' })
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\/=\+]+$/)
          .max(1024)
          .meta({ description: 'The token for the next page of results.' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          })
          .exactOptional(),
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
      z.object({
        savingsPlanArns: z
          .array(SavingsPlanArnSchema)
          .max(100)
          .meta({ description: 'The Amazon Resource Names (ARN) of the Savings Plans.' })
          .exactOptional(),
        savingsPlanIds: z
          .array(SavingsPlanIdSchema)
          .meta({ description: 'The IDs of the Savings Plans.' })
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\/=\+]+$/)
          .max(1024)
          .meta({ description: 'The token for the next page of results.' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          })
          .exactOptional(),
        states: z
          .array(SavingsPlanStateSchema)
          .meta({ description: 'The states.' })
          .exactOptional(),
        filters: z
          .array(SavingsPlanFilterSchema)
          .meta({ description: 'The filters.' })
          .exactOptional(),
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
      z.object({
        savingsPlanOfferingIds: z
          .array(UUIDSchema)
          .meta({ description: 'The IDs of the offerings.' })
          .exactOptional(),
        savingsPlanPaymentOptions: z
          .array(SavingsPlanPaymentOptionSchema)
          .meta({ description: 'The payment options.' })
          .exactOptional(),
        savingsPlanTypes: z
          .array(SavingsPlanTypeSchema)
          .meta({ description: 'The plan types.' })
          .exactOptional(),
        products: z
          .array(SavingsPlanProductTypeSchema)
          .meta({ description: 'The AWS products.' })
          .exactOptional(),
        serviceCodes: z
          .array(SavingsPlanRateServiceCodeSchema)
          .meta({ description: 'The services.' })
          .exactOptional(),
        usageTypes: z
          .array(SavingsPlanRateUsageTypeSchema)
          .meta({ description: 'The usage details of the line item in the billing report.' })
          .exactOptional(),
        operations: z
          .array(SavingsPlanRateOperationSchema)
          .meta({
            description: 'The specific AWS operation for the line item in the billing report.',
          })
          .exactOptional(),
        filters: z
          .array(SavingsPlanOfferingRateFilterElementSchema)
          .meta({ description: 'The filters.' })
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\/=\+]+$/)
          .max(1024)
          .meta({ description: 'The token for the next page of results.' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(0)
          .max(1000)
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          })
          .exactOptional(),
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
      z.object({
        offeringIds: z
          .array(UUIDSchema)
          .meta({ description: 'The IDs of the offerings.' })
          .exactOptional(),
        paymentOptions: z
          .array(SavingsPlanPaymentOptionSchema)
          .meta({ description: 'The payment options.' })
          .exactOptional(),
        productType: z
          .enum(['EC2', 'Fargate', 'Lambda', 'SageMaker'])
          .meta({ description: 'The product type.' })
          .exactOptional(),
        planTypes: z
          .array(SavingsPlanTypeSchema)
          .meta({ description: 'The plan type.' })
          .exactOptional(),
        durations: z
          .array(SavingsPlansDurationSchema)
          .meta({ description: 'The durations, in seconds.' })
          .exactOptional(),
        currencies: z
          .array(CurrencyCodeSchema)
          .meta({ description: 'The currencies.' })
          .exactOptional(),
        descriptions: z
          .array(SavingsPlanDescriptionSchema)
          .meta({ description: 'The descriptions.' })
          .exactOptional(),
        serviceCodes: z
          .array(SavingsPlanServiceCodeSchema)
          .meta({ description: 'The services.' })
          .exactOptional(),
        usageTypes: z
          .array(SavingsPlanUsageTypeSchema)
          .meta({ description: 'The usage details of the line item in the billing report.' })
          .exactOptional(),
        operations: z
          .array(SavingsPlanOperationSchema)
          .meta({
            description: 'The specific AWS operation for the line item in the billing report.',
          })
          .exactOptional(),
        filters: z
          .array(SavingsPlanOfferingFilterElementSchema)
          .meta({ description: 'The filters.' })
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\/=\+]+$/)
          .max(1024)
          .meta({ description: 'The token for the next page of results.' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(0)
          .max(1000)
          .meta({
            description:
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          })
          .exactOptional(),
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
      z.object({
        resourceArn: z
          .string()
          .regex(
            /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
          )
          .meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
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
      z.object({
        resourceArn: z
          .string()
          .regex(
            /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
          )
          .meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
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
      z.object({
        resourceArn: z
          .string()
          .regex(
            /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
          )
          .meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
        tagKeys: z.array(TagKeySchema).meta({ description: 'The tag keys.' }),
      }),
    )
    .output(UntagResourceResponseSchema),
}
