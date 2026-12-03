import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(DescribeSavingsPlansResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
