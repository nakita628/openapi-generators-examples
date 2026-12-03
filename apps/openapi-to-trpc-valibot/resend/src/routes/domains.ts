import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListDomainsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomains: t.procedure
    .input(CreateDomainRequestSchema)
    .output(CreateDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainId: t.procedure
    .input(v.object({ domain_id: v.string() }))
    .output(DomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure
    .input(v.object({ domain_id: v.string() }))
    .output(DeleteDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainId: t.procedure
    .input(
      v.object({
        domain_id: v.string(),
        open_tracking: v.optional(
          v.pipe(v.boolean(), v.description('Track the open rate of each email.')),
        ),
        click_tracking: v.optional(
          v.pipe(v.boolean(), v.description('Track clicks within the body of each HTML email.')),
        ),
        tls: v.pipe(
          v.optional(v.picklist(['opportunistic', 'enforced']), 'opportunistic'),
          v.description('enforced | opportunistic.'),
        ),
        capabilities: v.optional(DomainCapabilitiesSchema),
        tracking_subdomain: v.optional(
          v.pipe(v.string(), v.description('The subdomain to use for click and open tracking.')),
        ),
      }),
    )
    .output(UpdateDomainResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdVerify: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdForge: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsClaim: t.procedure
    .input(CreateDomainClaimRequestSchema)
    .output(DomainClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdClaim: t.procedure
    .input(v.object({ domain_id: v.string() }))
    .output(DomainClaimSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdClaimVerify: t.procedure
    .input(v.object({ domain_id: v.string() }))
    .output(DomainClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
