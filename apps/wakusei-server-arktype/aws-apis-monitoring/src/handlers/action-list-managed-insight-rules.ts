import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListManagedInsightRules = os
  .route({
    method: 'GET',
    path: '/#Action=ListManagedInsightRules',
    description:
      ' Returns a list that contains the number of managed Contributor Insights rules in your account. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      Action: type("'ListManagedInsightRules'"),
      Version: type("'2010-08-01'"),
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'ListManagedInsightRules'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
