import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDomainsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomains: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DomainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.String,
          open_tracking: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Track the open rate of each email.' }),
          ),
          click_tracking: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Track clicks within the body of each HTML email.',
            }),
          ),
          tls: Schema.Literals(['opportunistic', 'enforced'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('opportunistic')))
            .annotate({ description: 'enforced | opportunistic.' }),
          capabilities: Schema.optionalKey(DomainCapabilitiesSchema),
          tracking_subdomain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subdomain to use for click and open tracking.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDomainResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.String,
          scope: Schema.optionalKey(
            Schema.Array(Schema.Literal('forge')).annotate({
              description:
                'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdForge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.String,
          custom_return_path: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/),
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({
              description:
                "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsClaim: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDomainClaimRequestSchema))
    .output(Schema.toStandardSchemaV1(DomainClaimSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdClaim: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DomainClaimSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdClaimVerify: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DomainClaimSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
