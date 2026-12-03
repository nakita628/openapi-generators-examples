import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAnalytics = os
  .route({ method: 'GET', path: '/analytics', tags: ['analytics'] })
  .input(
    type({
      'start?': type('string'),
      'end?': type('string'),
      'label?': type('string'),
      'subaccounts?': type('string'),
      'group_by?': type("'date' | 'label' | 'subaccount' | 'country'"),
    }),
  )
  .output(
    type({
      'date?': 'string',
      'direct?': 'number.integer',
      'economy?': 'number.integer',
      'hlr?': 'number.integer',
      'inbound?': 'number.integer',
      'mnp?': 'number.integer',
      'usage_eur?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'voice?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
