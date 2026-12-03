import { os } from '@orpc/server'
import { type } from 'arktype'
import { RestoreDomainAccessResponseSchema } from '../components'

export const postRestoreDomainAccess = os
  .route({
    method: 'POST',
    path: '/restoreDomainAccess',
    description: 'Moves a domain to ACTIVE status if it was in the INACTIVE status.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      DomainName: type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The name of the domain.'),
    }),
  )
  .output(RestoreDomainAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
