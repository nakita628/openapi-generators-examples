import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, DomainSchema, DomainsSchema } from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['Domains'],
    summary: 'List all instance domains',
    description:
      'Use this endpoint to get a list of all domains for an instance.\nThe response will contain the primary domain for the instance and any satellite domains. Each domain in the response contains information about the URLs where Clerk operates and the required CNAME targets.',
    successDescription: 'A list of domains',
  })
  .output(DomainsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomains = os
  .route({
    method: 'POST',
    path: '/domains',
    tags: ['Domains'],
    summary: 'Add a domain',
    description:
      "Add a new domain for your instance.\nUseful in the case of multi-domain instances, allows adding satellite domains to an instance.\nThe new domain must have a `name`. The domain name can contain the port for development instances, like `localhost:3000`.\nSet `is_satellite` to `true` to add a satellite domain.\nTo migrate a production instance from an active provider domain to its first custom primary domain,\nset `is_satellite` to `false`. The custom domain becomes active and the provider domain stays attached.\nAdditional custom primary domains are not supported.\nIf you're planning to configure the new satellite domain to run behind a proxy, pass the `proxy_url` parameter accordingly.\nAdding a custom primary domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
    successDescription: 'A domain',
  })
  .input(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The new domain name. Can contain the port for development instances.'),
      ),
      is_satellite: v.pipe(
        v.boolean(),
        v.description(
          'Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.',
        ),
      ),
      proxy_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.',
          ),
        ),
      ),
    }),
  )
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/domains/{domain_id}',
    tags: ['Domains'],
    summary: 'Delete a domain',
    description:
      "Deletes a domain for the instance.\nThe instance's active domain cannot be deleted.\nDeleting a non-satellite domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
    successDescription: 'Deleted Object',
  })
  .input(v.object({ domain_id: v.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainsDomainId = os
  .route({
    method: 'PATCH',
    path: '/domains/{domain_id}',
    tags: ['Domains'],
    summary: 'Update a domain',
    description:
      "The `proxy_url` can be updated only for production instances.\nUpdate one of the instance's domains. Both primary and satellite domains can be updated.\nIf you choose to use Clerk via proxy, use this endpoint to specify the `proxy_url`.\nWhenever you decide you'd rather switch to DNS setup for Clerk, simply set `proxy_url`\nto `null` for the domain. When you update a production instance's primary domain name,\nyou have to make sure that you've completed all the necessary setup steps for DNS and\nemails to work. Expect downtime otherwise. Updating a primary domain's name will also\nupdate the instance's home origin, affecting the default application paths.\nUpdating the `name` or `is_secondary` of a primary domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
    successDescription: 'A domain',
  })
  .input(
    v.object({
      domain_id: v.string(),
      name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The new domain name. For development instances, can contain the port,\ni.e `myhostname:3000`. For production instances, must be a valid FQDN,\ni.e `mysite.com`. Cannot contain protocol scheme.',
          ),
        ),
      ),
      proxy_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "The full URL of the proxy that will forward requests to Clerk's Frontend API.\nCan only be updated for production instances.",
          ),
        ),
      ),
      is_secondary: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
          ),
        ),
      ),
    }),
  )
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
