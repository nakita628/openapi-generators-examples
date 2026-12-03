import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      DomainEndpointOptions: type({
        'EnforceHTTPS?': type(BooleanSchema).and(
          type('unknown').describe('Whether the domain is HTTPS only enabled.'),
        ),
        'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
          type('unknown').describe('The minimum required TLS version'),
        ),
      }).describe("The domain's endpoint options."),
      Action: type("'UpdateDomainEndpointOptions'"),
      Version: type("'2013-01-01'"),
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
  .input(type({ Action: type("'UpdateDomainEndpointOptions'"), Version: type("'2013-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
