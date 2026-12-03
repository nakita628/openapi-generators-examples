import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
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
    .input(z.object({ domain_id: z.string() }))
    .output(DomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure
    .input(z.object({ domain_id: z.string() }))
    .output(DeleteDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainId: t.procedure
    .input(
      z.object({
        domain_id: z.string(),
        open_tracking: z
          .boolean()
          .meta({ description: 'Track the open rate of each email.' })
          .exactOptional(),
        click_tracking: z
          .boolean()
          .meta({ description: 'Track clicks within the body of each HTML email.' })
          .exactOptional(),
        tls: z
          .enum(['opportunistic', 'enforced'])
          .default('opportunistic')
          .meta({ description: 'enforced | opportunistic.' })
          .exactOptional(),
        capabilities: DomainCapabilitiesSchema.exactOptional(),
        tracking_subdomain: z
          .string()
          .meta({ description: 'The subdomain to use for click and open tracking.' })
          .exactOptional(),
      }),
    )
    .output(UpdateDomainResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdVerify: t.procedure
    .input(
      z.object({
        domain_id: z.string(),
        scope: z
          .array(z.literal('forge'))
          .meta({
            description:
              'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
          })
          .exactOptional(),
      }),
    )
    .output(VerifyDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdForge: t.procedure
    .input(
      z.object({
        domain_id: z.string(),
        custom_return_path: z
          .string()
          .regex(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/)
          .min(2)
          .max(63)
          .meta({
            description:
              "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
          })
          .exactOptional(),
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
    .input(z.object({ domain_id: z.string() }))
    .output(DomainClaimSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdClaimVerify: t.procedure
    .input(z.object({ domain_id: z.string() }))
    .output(DomainClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
