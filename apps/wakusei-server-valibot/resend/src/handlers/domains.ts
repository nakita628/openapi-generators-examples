import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ domain_id: v.string() }))
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/domains/{domain_id}',
    tags: ['Domains'],
    summary: 'Remove an existing domain',
  })
  .input(v.object({ domain_id: v.string() }))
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
    v.object({
      domain_id: v.string(),
      open_tracking: v.optional(
        v.pipe(v.boolean(), v.description('Track the open rate of each email.')),
      ),
      click_tracking: v.optional(
        v.pipe(v.boolean(), v.description('Track clicks within the body of each HTML email.')),
      ),
      tls: v.optional(
        v.pipe(
          v.optional(v.picklist(['opportunistic', 'enforced']), 'opportunistic'),
          v.description('enforced | opportunistic.'),
        ),
      ),
      capabilities: v.optional(DomainCapabilitiesSchema),
      tracking_subdomain: v.optional(
        v.pipe(v.string(), v.description('The subdomain to use for click and open tracking.')),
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
    v.object({
      domain_id: v.string(),
      scope: v.optional(
        v.pipe(
          v.array(v.literal('forge')),
          v.description(
            'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
          ),
        ),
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
    v.object({
      domain_id: v.string(),
      custom_return_path: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/),
            v.minCodePoints(2),
            v.maxCodePoints(63),
          ),
          v.description(
            "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
          ),
        ),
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
  .input(v.object({ domain_id: v.string() }))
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
  .input(v.object({ domain_id: v.string() }))
  .output(DomainClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
