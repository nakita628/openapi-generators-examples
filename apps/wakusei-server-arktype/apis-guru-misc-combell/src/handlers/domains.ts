import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DomainDetailSchema,
  DomainSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
} from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['Domains'],
    summary: 'Overviews of domains',
    successDescription: 'Success',
  })
  .input(
    type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    }),
  )
  .output(type(DomainSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsRegistrations = os
  .route({
    method: 'POST',
    path: '/domains/registrations',
    tags: ['Domains'],
    summary: 'Register a domain',
    description:
      "Registers an available domain.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(RegisterDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsTransfers = os
  .route({
    method: 'POST',
    path: '/domains/transfers',
    tags: ['Domains'],
    summary: 'Transfer a domain',
    description:
      "Transfers a domain with a transfer authorization code.<br />Domain names with extension '.ca' are only available for registrants with country code 'CA'.",
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(TransferDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainName = os
  .route({
    method: 'GET',
    path: '/domains/{domainName}',
    tags: ['Domains'],
    summary: 'Details of a domain',
    successDescription: 'Success',
  })
  .input(
    type({ domainName: type('string'), domain_name: type('string').describe('The domain name') }),
  )
  .output(DomainDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDomainsDomainNameNameservers = os
  .route({
    method: 'PUT',
    path: '/domains/{domainName}/nameservers',
    tags: ['Domains'],
    summary: 'Edit domain name servers',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('The domain name'),
      'name_servers?': type('string[]').describe('List of name servers.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDomainsDomainNameRenew = os
  .route({
    method: 'PUT',
    path: '/domains/{domainName}/renew',
    tags: ['Domains'],
    summary: 'Edit domain name renew state',
    description:
      "Allowed if can_toggle_renew is true on the domain detail:<br /><ul><li>If there are no unpaid invoices for the domain name anymore.</li><li>If the renewal won't start within 1 month.</li></ul>\r\nAllowed if the requesting user has the finance role.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('The domain name'),
      'will_renew?': type('boolean').describe('Indication of renewal.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
