import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCheckDNSAvailability = os
  .route({
    method: 'GET',
    path: '/#Action=CheckDNSAvailability',
    description: 'Checks if the specified CNAME is available.',
    successDescription: 'Success',
  })
  .input(
    type({
      CNAMEPrefix: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      Action: type("'CheckDNSAvailability'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCheckDNSAvailability = os
  .route({
    method: 'POST',
    path: '/#Action=CheckDNSAvailability',
    description: 'Checks if the specified CNAME is available.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CheckDNSAvailability'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
