import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdatePartnerStatus = os
  .route({
    method: 'GET',
    path: '/#Action=UpdatePartnerStatus',
    description: 'Updates the status of a partner integration.',
    successDescription: 'Success',
  })
  .input(
    type({
      AccountId: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      ClusterIdentifier: type('string')
        .and(/^[a-zA-Z0-9\-]+$/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      DatabaseName: type('string')
        .and(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters')),
      PartnerName: type('string')
        .and(/^[a-zA-Z0-9\-_]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Status: type("'Active' | 'Inactive' | 'RuntimeFailure' | 'ConnectionFailure'"),
      'StatusMessage?': type('string')
        .and(/^[\x20-\x7E]+$/)
        .narrow(
          (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
        ),
      Action: type("'UpdatePartnerStatus'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdatePartnerStatus = os
  .route({
    method: 'POST',
    path: '/#Action=UpdatePartnerStatus',
    description: 'Updates the status of a partner integration.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'UpdatePartnerStatus'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
