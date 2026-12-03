import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuthenticationDomainSchema,
  DomainAuthentication200ResponseSchema,
  DomainAuthenticationDomainSpfSchema,
  LinkBranding200ResponseSchema,
  ReverseDnsSchema,
} from '../components'

const t = initTRPC.create()

export const whitelabelRouter = t.router({
  postWhitelabelDnsEmail: t.procedure
    .input(
      z
        .object({
          domain_id: z.int().min(0).meta({ description: 'The ID of your SendGrid domain record.' }),
          email: z
            .email()
            .meta({ description: 'The email address to send the DNS information to.' }),
          link_id: z.int().min(0),
          message: z
            .string()
            .default('Please set these DNS records in our hosting solution.')
            .meta({
              description:
                'A custom text block to include in the email body sent with the records.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              domain_id: 46873408,
              email: 'my_colleague@example.com',
              link_id: 29719392,
              message: 'DNS Record for verification',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomains: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        exclude_subusers: z.boolean().exactOptional(),
        username: z.string().exactOptional(),
        domain: z.string().exactOptional(),
      }),
    )
    .output(DomainAuthentication200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomains: t.procedure
    .input(
      z
        .object({
          automatic_security: z
            .boolean()
            .meta({
              description:
                'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
            })
            .exactOptional(),
          custom_dkim_selector: z
            .string()
            .meta({ description: 'Add a custom DKIM selector. Accepts three letters or numbers.' })
            .exactOptional(),
          custom_spf: z
            .boolean()
            .meta({
              description:
                'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
            })
            .exactOptional(),
          default: z
            .boolean()
            .meta({
              description:
                "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
            })
            .exactOptional(),
          domain: z.string().meta({ description: 'Domain being authenticated.' }),
          ips: z
            .array(z.string())
            .meta({
              description:
                'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
            })
            .exactOptional(),
          subdomain: z
            .string()
            .meta({ description: 'The subdomain to use for this authenticated domain.' })
            .exactOptional(),
          username: z
            .string()
            .meta({ description: 'The username associated with this domain.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              automatic_security: false,
              custom_spf: true,
              default: true,
              domain: 'example.com',
              ips: ['192.168.1.1', '192.168.1.2'],
              subdomain: 'news',
              username: 'john@example.com',
            },
          ],
        }),
    )
    .output(AuthenticationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsDefault: t.procedure
    .input(z.object({ domain: z.string().exactOptional() }))
    .output(DomainAuthentication200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsSubuser: t.procedure
    .input(z.object({ username: z.string() }))
    .output(DomainAuthenticationDomainSpfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsSubuser: t.procedure
    .input(z.object({ username: z.string().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsDomainId: t.procedure
    .input(z.object({ domain_id: z.string() }))
    .output(AuthenticationDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsDomainId: t.procedure
    .input(z.object({ domain_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhitelabelDomainsDomainId: t.procedure
    .input(
      z.object({
        domain_id: z.string(),
        custom_spf: z
          .boolean()
          .default(false)
          .meta({
            description: 'Indicates whether to generate a custom SPF record for manual security.',
          })
          .exactOptional(),
        default: z
          .boolean()
          .default(false)
          .meta({ description: 'Indicates whether this is the default authenticated domain.' })
          .exactOptional(),
      }),
    )
    .output(DomainAuthentication200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsDomainIdSubuser: t.procedure
    .input(
      z.object({
        domain_id: z.int(),
        username: z
          .string()
          .meta({ description: 'Username to associate with the authenticated domain.' }),
      }),
    )
    .output(DomainAuthenticationDomainSpfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsIdIps: t.procedure
    .input(
      z.object({
        id: z.int(),
        ip: z
          .string()
          .meta({
            description:
              'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
          }),
      }),
    )
    .output(DomainAuthenticationDomainSpfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsIdIpsIp: t.procedure
    .input(z.object({ id: z.int(), ip: z.string() }))
    .output(DomainAuthenticationDomainSpfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsIdValidate: t.procedure
    .input(z.object({ id: z.int() }))
    .output(
      z.object({
        id: z.int().meta({ description: 'The ID of the authenticated domain.' }).exactOptional(),
        valid: z
          .boolean()
          .meta({ description: 'Indicates if this is a valid authenticated domain.' })
          .exactOptional(),
        validation_results: z
          .object({
            dkim1: z
              .object({
                reason: z.string().nullable().exactOptional(),
                valid: z
                  .boolean()
                  .meta({ description: 'Indicates if the DNS record is valid.' })
                  .exactOptional(),
              })
              .meta({ description: 'A DNS record for this authenticated domain.' })
              .exactOptional(),
            dkim2: z
              .object({
                reason: z.string().nullable().exactOptional(),
                valid: z
                  .boolean()
                  .meta({ description: 'Indicates if the DNS record is valid.' })
                  .exactOptional(),
              })
              .meta({ description: 'A DNS record for this authenticated domain.' })
              .exactOptional(),
            mail_cname: z
              .object({
                reason: z
                  .string()
                  .nullable()
                  .meta({ description: 'The reason this record is invalid.' })
                  .exactOptional(),
                valid: z
                  .boolean()
                  .meta({ description: 'Indicates if this DNS record is valid.' })
                  .exactOptional(),
              })
              .meta({ description: 'The CNAME record for the authenticated domain.' })
              .exactOptional(),
            spf: z
              .object({
                reason: z.string().nullable().exactOptional(),
                valid: z
                  .boolean()
                  .meta({ description: 'Indicates if the SPF record is valid.' })
                  .exactOptional(),
              })
              .meta({ description: 'The SPF record for the authenticated domain.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The individual DNS records that are checked when validating, including the reason for any invalid DNS records.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelIps: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        ip: z.string().exactOptional(),
      }),
    )
    .output(z.array(ReverseDnsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelIps: t.procedure
    .input(
      z
        .object({
          domain: z
            .string()
            .meta({
              description:
                'The root, or sending, domain that will be used to send message from the IP address.',
            }),
          ip: z
            .string()
            .meta({ description: 'The IP address for which you want to set up reverse DNS.' }),
          subdomain: z
            .string()
            .meta({
              description:
                'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }] }),
    )
    .output(ReverseDnsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelIpsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ReverseDnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelIpsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelIpsIdValidate: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        id: z.int().meta({ description: 'The ID of the reverse DNS record.' }),
        valid: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'Indicates if the reverse DNS record is valid.' }),
        validation_results: z
          .object({
            a_record: z
              .object({
                reason: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
                  }),
                valid: z
                  .union([z.literal(true), z.literal(false)])
                  .meta({ description: 'Indicates if the reverse DNS record could be validated.' }),
              })
              .exactOptional(),
          })
          .meta({ description: 'The specific results of the validation.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinks: t.procedure
    .input(z.object({ limit: z.int().exactOptional() }))
    .output(z.array(LinkBranding200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinks: t.procedure
    .input(
      z
        .object({
          default: z
            .union([z.literal(true), z.literal(false)])
            .meta({
              description:
                'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
            })
            .exactOptional(),
          domain: z
            .string()
            .meta({
              description:
                'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
            }),
          subdomain: z
            .string()
            .meta({
              description:
                'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ default: true, domain: 'example.com', subdomain: 'mail' }] }),
    )
    .output(LinkBranding200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksDefault: t.procedure
    .input(z.object({ domain: z.string().exactOptional() }))
    .output(LinkBranding200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksSubuser: t.procedure
    .input(z.object({ username: z.string() }))
    .output(LinkBranding200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelLinksSubuser: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(LinkBranding200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelLinksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhitelabelLinksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        default: z
          .union([z.literal(true), z.literal(false)])
          .meta({
            description:
              'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
          })
          .exactOptional(),
      }),
    )
    .output(LinkBranding200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinksIdValidate: t.procedure
    .input(z.object({ id: z.int() }))
    .output(
      z.object({
        id: z.int().meta({ description: 'The ID of the branded link.' }),
        valid: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'Indicates if the link branding is valid.' }),
        validation_results: z
          .object({
            domain_cname: z
              .object({
                reason: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
                  }),
                valid: z
                  .union([z.literal(true), z.literal(false)])
                  .meta({ description: 'Indicates if this DNS record is valid.' }),
              })
              .meta({
                description:
                  'The DNS record generated for the sending domain used for this branded link.',
              }),
            owner_cname: z
              .object({
                reason: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Null if valid. If the DNS record is invalid, this will explain why.',
                  }),
                valid: z
                  .union([z.literal(true), z.literal(false)])
                  .meta({ description: 'Indicates if the DNS record is valid.' }),
              })
              .meta({ description: 'The DNS record created to verify the branded link.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The individual validation results for each of the DNS records associated with this branded link.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinksLinkIdSubuser: t.procedure
    .input(
      z.object({
        link_id: z.int(),
        username: z
          .string()
          .meta({
            description:
              'The username of the subuser account that you want to associate the branded link with.',
          })
          .exactOptional(),
      }),
    )
    .output(LinkBranding200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
