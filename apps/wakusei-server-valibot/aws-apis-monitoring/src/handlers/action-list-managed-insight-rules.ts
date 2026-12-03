import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListManagedInsightRules = os
  .route({
    method: 'GET',
    path: '/#Action=ListManagedInsightRules',
    description:
      ' Returns a list that contains the number of managed Contributor Insights rules in your account. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      Action: v.literal('ListManagedInsightRules'),
      Version: v.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListManagedInsightRules = os
  .route({
    method: 'POST',
    path: '/#Action=ListManagedInsightRules',
    description:
      ' Returns a list that contains the number of managed Contributor Insights rules in your account. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('ListManagedInsightRules'),
      Version: v.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
