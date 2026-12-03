import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DomainName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
        v.description(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      ),
      DomainEndpointOptions: v.pipe(
        v.partial(
          v.object({
            EnforceHTTPS: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Whether the domain is HTTPS only enabled.')),
            ]),
            TLSSecurityPolicy: v.intersect([
              TLSSecurityPolicySchema,
              v.pipe(v.any(), v.description('The minimum required TLS version')),
            ]),
          }),
        ),
        v.description("The domain's endpoint options."),
      ),
      Action: v.literal('UpdateDomainEndpointOptions'),
      Version: v.literal('2013-01-01'),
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
    v.object({
      Action: v.literal('UpdateDomainEndpointOptions'),
      Version: v.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
