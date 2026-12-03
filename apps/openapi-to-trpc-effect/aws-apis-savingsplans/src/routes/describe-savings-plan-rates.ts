import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSavingsPlanRatesResponseSchema, SavingsPlanRateFilterSchema } from '../components'

const t = initTRPC.create()

export const DescribeSavingsPlanRatesRouter = t.router({
  postDescribeSavingsPlanRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          savingsPlanId: Schema.String.annotate({ description: 'The ID of the Savings Plan.' }),
          filters: Schema.optionalKey(
            Schema.Array(SavingsPlanRateFilterSchema).annotate({ description: 'The filters.' }),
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({
              description:
                'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSavingsPlanRatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
