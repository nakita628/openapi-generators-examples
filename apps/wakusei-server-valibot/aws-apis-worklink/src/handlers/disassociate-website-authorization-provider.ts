import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      AuthorizationProviderId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('A unique identifier for the authorization provider.'),
      ),
    }),
  )
  .output(DisassociateWebsiteAuthorizationProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
