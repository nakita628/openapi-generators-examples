import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema, TLSSecurityPolicySchema } from '../components'

export const getActionUpdateDomainEndpointOptions = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateDomainEndpointOptions',
    description:
      'Updates the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/[a-z][a-z0-9\-]+/)
        .min(3)
        .max(28)
        .meta({
          description:
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      DomainEndpointOptions: z
        .object({
          EnforceHTTPS: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Whether the domain is HTTPS only enabled.' }),
            )
            .exactOptional(),
          TLSSecurityPolicy: z
            .intersection(
              TLSSecurityPolicySchema,
              z.any().meta({ description: 'The minimum required TLS version' }),
            )
            .exactOptional(),
        })
        .meta({ description: "The domain's endpoint options." }),
      Action: z.literal('UpdateDomainEndpointOptions'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateDomainEndpointOptions = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateDomainEndpointOptions',
    description:
      'Updates the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('UpdateDomainEndpointOptions'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
