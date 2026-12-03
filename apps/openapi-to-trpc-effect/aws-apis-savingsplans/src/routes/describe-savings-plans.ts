import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSavingsPlansResponseSchema,
  SavingsPlanArnSchema,
  SavingsPlanFilterSchema,
  SavingsPlanIdSchema,
  SavingsPlanStateSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeSavingsPlansRouter = t.router({
  postDescribeSavingsPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          savingsPlanArns: Schema.optionalKey(
            Schema.Array(SavingsPlanArnSchema)
              .check(Schema.isMaxLength(100))
              .annotate({ description: 'The Amazon Resource Names (ARN) of the Savings Plans.' }),
          ),
          savingsPlanIds: Schema.optionalKey(
            Schema.Array(SavingsPlanIdSchema).annotate({
              description: 'The IDs of the Savings Plans.',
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({
              description:
                'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
            }),
          ),
          states: Schema.optionalKey(
            Schema.Array(SavingsPlanStateSchema).annotate({ description: 'The states.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(SavingsPlanFilterSchema).annotate({ description: 'The filters.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSavingsPlansResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
