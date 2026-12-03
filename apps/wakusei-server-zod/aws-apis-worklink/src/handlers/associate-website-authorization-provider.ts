import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      AuthorizationProviderType: z
        .literal('SAML')
        .meta({ description: 'The authorization provider type.' }),
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .min(1)
        .max(253)
        .meta({
          description:
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
        })
        .exactOptional(),
    }),
  )
  .output(AssociateWebsiteAuthorizationProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
