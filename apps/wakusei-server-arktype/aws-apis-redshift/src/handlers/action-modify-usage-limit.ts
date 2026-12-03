import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyUsageLimit = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyUsageLimit',
    description:
      "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
    successDescription: 'Success',
  })
  .input(
    type({
      UsageLimitId: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'Amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'BreachAction?': type("'log' | 'emit-metric' | 'disable'"),
      Action: type("'ModifyUsageLimit'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyUsageLimit = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyUsageLimit',
    description:
      "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyUsageLimit'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
