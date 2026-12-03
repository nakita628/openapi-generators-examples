import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssociateWebsiteAuthorizationProviderResponseSchema } from '../components'

export const postAssociateWebsiteAuthorizationProvider = os
  .route({
    method: 'POST',
    path: '/associateWebsiteAuthorizationProvider',
    description:
      'Associates a website authorization provider with a specified fleet. This is used to authorize users against associated websites in the company network.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      AuthorizationProviderType: v.pipe(
        v.literal('SAML'),
        v.description('The authorization provider type.'),
      ),
      DomainName: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(253),
          ),
          v.description(
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
          ),
        ),
      ),
    }),
  )
  .output(AssociateWebsiteAuthorizationProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
