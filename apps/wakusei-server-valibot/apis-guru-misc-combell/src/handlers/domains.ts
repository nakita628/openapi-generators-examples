import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The number of items to skip in the resultset.'),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
        ),
      ),
    }),
  )
  .output(v.array(DomainSchema))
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('The domain name')),
    }),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('The domain name')),
      name_servers: v.optional(v.pipe(v.array(v.string()), v.description('List of name servers.'))),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('The domain name')),
      will_renew: v.optional(v.pipe(v.boolean(), v.description('Indication of renewal.'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
