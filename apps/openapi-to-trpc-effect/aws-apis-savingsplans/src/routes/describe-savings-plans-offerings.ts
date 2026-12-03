import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CurrencyCodeSchema,
  DescribeSavingsPlansOfferingsResponseSchema,
  SavingsPlanDescriptionSchema,
  SavingsPlanOfferingFilterElementSchema,
  SavingsPlanOperationSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanServiceCodeSchema,
  SavingsPlanTypeSchema,
  SavingsPlanUsageTypeSchema,
  SavingsPlansDurationSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeSavingsPlansOfferingsRouter = t.router({
  postDescribeSavingsPlansOfferings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringIds: Schema.optionalKey(
            Schema.Array(UUIDSchema).annotate({ description: 'The IDs of the offerings.' }),
          ),
          paymentOptions: Schema.optionalKey(
            Schema.Array(SavingsPlanPaymentOptionSchema).annotate({
              description: 'The payment options.',
            }),
          ),
          productType: Schema.optionalKey(
            Schema.Literals(['EC2', 'Fargate', 'Lambda', 'SageMaker']).annotate({
              description: 'The product type.',
            }),
          ),
          planTypes: Schema.optionalKey(
            Schema.Array(SavingsPlanTypeSchema).annotate({ description: 'The plan type.' }),
          ),
          durations: Schema.optionalKey(
            Schema.Array(SavingsPlansDurationSchema).annotate({
              description: 'The durations, in seconds.',
            }),
          ),
          currencies: Schema.optionalKey(
            Schema.Array(CurrencyCodeSchema).annotate({ description: 'The currencies.' }),
          ),
          descriptions: Schema.optionalKey(
            Schema.Array(SavingsPlanDescriptionSchema).annotate({
              description: 'The descriptions.',
            }),
          ),
          serviceCodes: Schema.optionalKey(
            Schema.Array(SavingsPlanServiceCodeSchema).annotate({ description: 'The services.' }),
          ),
          usageTypes: Schema.optionalKey(
            Schema.Array(SavingsPlanUsageTypeSchema).annotate({
              description: 'The usage details of the line item in the billing report.',
            }),
          ),
          operations: Schema.optionalKey(
            Schema.Array(SavingsPlanOperationSchema).annotate({
              description: 'The specific AWS operation for the line item in the billing report.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(SavingsPlanOfferingFilterElementSchema).annotate({
              description: 'The filters.',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9\/=\+]+$/),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The token for the next page of results.' }),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({
              description:
                'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSavingsPlansOfferingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
