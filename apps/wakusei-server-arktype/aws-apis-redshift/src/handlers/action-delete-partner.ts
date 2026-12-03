import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeletePartner = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePartner',
    description:
      "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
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
      Action: type("'DeletePartner'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeletePartner = os
  .route({
    method: 'POST',
    path: '/#Action=DeletePartner',
    description:
      "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeletePartner'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
