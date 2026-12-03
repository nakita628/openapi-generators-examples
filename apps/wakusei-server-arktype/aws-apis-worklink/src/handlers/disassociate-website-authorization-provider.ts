import { os } from '@orpc/server'
import { type } from 'arktype'
import { DisassociateWebsiteAuthorizationProviderResponseSchema } from '../components'

export const postDisassociateWebsiteAuthorizationProvider = os
  .route({
    method: 'POST',
    path: '/disassociateWebsiteAuthorizationProvider',
    description:
      "Disassociates a website authorization provider from a specified fleet. After the disassociation, users can't load any associated websites that require this authorization provider.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      AuthorizationProviderId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique identifier for the authorization provider.'),
    }),
  )
  .output(DisassociateWebsiteAuthorizationProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
