import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDomainClaimRequestSchema,
  CreateDomainRequestSchema,
  CreateDomainResponseSchema,
  DeleteDomainResponseSchema,
  DomainCapabilitiesSchema,
  DomainClaimSchema,
  DomainSchema,
  ListDomainsResponseSchema,
  UpdateDomainResponseSuccessSchema,
  VerifyDomainResponseSchema,
} from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['Domains'],
    summary: 'Retrieve a list of domains',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomains = os
  .route({
    method: 'POST',
    path: '/domains',
    tags: ['Domains'],
    summary: 'Create a new domain',
    successStatus: 201,
  })
  .input(CreateDomainRequestSchema)
  .output(CreateDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainId = os
  .route({
    method: 'GET',
    path: '/domains/{domain_id}',
    tags: ['Domains'],
    summary: 'Retrieve a single domain',
  })
  .input(type({ domain_id: type('string') }))
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/domains/{domain_id}',
    tags: ['Domains'],
    summary: 'Remove an existing domain',
  })
  .input(type({ domain_id: type('string') }))
  .output(DeleteDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainsDomainId = os
  .route({
    method: 'PATCH',
    path: '/domains/{domain_id}',
    tags: ['Domains'],
    summary: 'Update an existing domain',
  })
  .input(
    type({
      domain_id: type('string'),
      'open_tracking?': type('boolean').describe('Track the open rate of each email.'),
      'click_tracking?': type('boolean').describe(
        'Track clicks within the body of each HTML email.',
      ),
      'tls?': type("'opportunistic' | 'enforced'").describe('enforced | opportunistic.'),
      'capabilities?': DomainCapabilitiesSchema,
      'tracking_subdomain?': type('string').describe(
        'The subdomain to use for click and open tracking.',
      ),
    }),
  )
  .output(UpdateDomainResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainIdVerify = os
  .route({
    method: 'POST',
    path: '/domains/{domain_id}/verify',
    tags: ['Domains'],
    summary: 'Verify an existing domain',
    description:
      "Triggers verification of the domain's DNS records including DKIM, SPF, and the tracking CNAME (if a tracking subdomain is configured). Pass `scope` to limit the check to specific records.",
  })
  .input(
    type({
      domain_id: type('string'),
      'scope?': type("'forge'[]").describe(
        'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
      ),
    }),
  )
  .output(VerifyDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainIdForge = os
  .route({
    method: 'POST',
    path: '/domains/{domain_id}/forge',
    tags: ['Domains'],
    summary: 'Enable Forge for a domain',
    description:
      'Put a domain\'s sending on Resend Forge. The domain must be a sending domain: receive-only domains, domains on a dedicated IP, and domains with legacy DKIM get a `forge_unavailable` error. The response includes the DNS record Forge needs. Add it to your DNS and call the verify domain endpoint with `scope: ["forge"]`, then poll the retrieve domain endpoint until the Forge record\'s `status` is `verified`. The domain keeps sending through its current records while the Forge record verifies, so there is no interruption. Calling this endpoint again just returns the current state.',
  })
  .input(
    type({
      domain_id: type('string'),
      'custom_return_path?': type('string')
        .and(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe(
          "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
        ),
    }),
  )
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsClaim = os
  .route({
    method: 'POST',
    path: '/domains/claim',
    tags: ['Domains'],
    summary: 'Claim a domain',
    description:
      "Start a claim for a domain that another Resend account has already verified. The domain is recreated under your account with fresh DKIM keys, so the previous account's DNS records cannot be reused. Returns a TXT record to add to your DNS to prove ownership. Uses the same request body as creating a domain.",
    successDescription: 'An identical pending claim already existed and was returned unchanged.',
  })
  .input(CreateDomainClaimRequestSchema)
  .output(DomainClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainIdClaim = os
  .route({
    method: 'GET',
    path: '/domains/{domain_id}/claim',
    tags: ['Domains'],
    summary: 'Retrieve a domain claim',
    description: 'Retrieve the latest claim for the placeholder domain created by the claim.',
  })
  .input(type({ domain_id: type('string') }))
  .output(DomainClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainIdClaimVerify = os
  .route({
    method: 'POST',
    path: '/domains/{domain_id}/claim/verify',
    tags: ['Domains'],
    summary: 'Verify a domain claim',
    description:
      'Trigger asynchronous DNS verification and ownership transfer for a domain claim. The claim stays `pending` while verification runs; poll the retrieve endpoint for status. Once `completed`, the transferred domain has new DKIM records that must be added to DNS and verified via the standard domain verify endpoint.',
  })
  .input(type({ domain_id: type('string') }))
  .output(DomainClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
