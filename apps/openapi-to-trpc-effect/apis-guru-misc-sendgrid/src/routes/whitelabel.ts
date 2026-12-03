import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
            { description: 'The ID of your SendGrid domain record.' },
          ),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address to send the DNS information to.' }),
          link_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          message: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('Please set these DNS records in our hosting solution.'),
            ),
          ).annotate({
            description: 'A custom text block to include in the email body sent with the records.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              domain_id: 46873408,
              email: 'my_colleague@example.com',
              link_id: 29719392,
              message: 'DNS Record for verification',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          exclude_subusers: Schema.optionalKey(Schema.Boolean),
          username: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainAuthentication200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automatic_security: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
            }),
          ),
          custom_dkim_selector: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Add a custom DKIM selector. Accepts three letters or numbers.',
            }),
          ),
          custom_spf: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
            }),
          ),
          default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
            }),
          ),
          domain: Schema.String.annotate({ description: 'Domain being authenticated.' }),
          ips: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
            }),
          ),
          subdomain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subdomain to use for this authenticated domain.',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'The username associated with this domain.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticationDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(DomainAuthentication200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsSubuser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(DomainAuthenticationDomainSpfSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsSubuser: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuthenticationDomainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhitelabelDomainsDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.String,
          custom_spf: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Indicates whether to generate a custom SPF record for manual security.',
          }),
          default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Indicates whether this is the default authenticated domain.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainAuthentication200ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsDomainIdSubuser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.Number.check(Schema.isInt()),
          username: Schema.String.annotate({
            description: 'Username to associate with the authenticated domain.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainAuthenticationDomainSpfSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsIdIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          ip: Schema.String.annotate({
            description:
              'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainAuthenticationDomainSpfSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsIdIpsIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), ip: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainAuthenticationDomainSpfSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsIdValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the authenticated domain.',
            }),
          ),
          valid: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if this is a valid authenticated domain.',
            }),
          ),
          validation_results: Schema.optionalKey(
            Schema.Struct({
              dkim1: Schema.optionalKey(
                Schema.Struct({
                  reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  valid: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates if the DNS record is valid.',
                    }),
                  ),
                }).annotate({ description: 'A DNS record for this authenticated domain.' }),
              ),
              dkim2: Schema.optionalKey(
                Schema.Struct({
                  reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  valid: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates if the DNS record is valid.',
                    }),
                  ),
                }).annotate({ description: 'A DNS record for this authenticated domain.' }),
              ),
              mail_cname: Schema.optionalKey(
                Schema.Struct({
                  reason: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The reason this record is invalid.',
                    }),
                  ),
                  valid: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates if this DNS record is valid.',
                    }),
                  ),
                }).annotate({ description: 'The CNAME record for the authenticated domain.' }),
              ),
              spf: Schema.optionalKey(
                Schema.Struct({
                  reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  valid: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates if the SPF record is valid.',
                    }),
                  ),
                }).annotate({ description: 'The SPF record for the authenticated domain.' }),
              ),
            }).annotate({
              description:
                'The individual DNS records that are checked when validating, including the reason for any invalid DNS records.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReverseDnsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description:
              'The root, or sending, domain that will be used to send message from the IP address.',
          }),
          ip: Schema.String.annotate({
            description: 'The IP address for which you want to set up reverse DNS.',
          }),
          subdomain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReverseDnsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelIpsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReverseDnsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelIpsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelIpsIdValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the reverse DNS record.',
          }),
          valid: Schema.Literals([true, false]).annotate({
            description: 'Indicates if the reverse DNS record is valid.',
          }),
          validation_results: Schema.Struct({
            a_record: Schema.optionalKey(
              Schema.Struct({
                reason: Schema.NullOr(Schema.String).annotate({
                  description:
                    'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
                }),
                valid: Schema.Literals([true, false]).annotate({
                  description: 'Indicates if the reverse DNS record could be validated.',
                }),
              }),
            ),
          }).annotate({ description: 'The specific results of the validation.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LinkBranding200ResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.optionalKey(
            Schema.Literals([true, false]).annotate({
              description:
                'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
            }),
          ),
          domain: Schema.String.annotate({
            description:
              'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
          }),
          subdomain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ default: true, domain: 'example.com', subdomain: 'mail' }],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkBranding200ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(LinkBranding200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksSubuser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkBranding200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelLinksSubuser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(LinkBranding200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelLinksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhitelabelLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          default: Schema.optionalKey(
            Schema.Literals([true, false]).annotate({
              description:
                'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkBranding200ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinksIdValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the branded link.',
          }),
          valid: Schema.Literals([true, false]).annotate({
            description: 'Indicates if the link branding is valid.',
          }),
          validation_results: Schema.Struct({
            domain_cname: Schema.Struct({
              reason: Schema.NullOr(Schema.String).annotate({
                description:
                  'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
              }),
              valid: Schema.Literals([true, false]).annotate({
                description: 'Indicates if this DNS record is valid.',
              }),
            }).annotate({
              description:
                'The DNS record generated for the sending domain used for this branded link.',
            }),
            owner_cname: Schema.optionalKey(
              Schema.Struct({
                reason: Schema.NullOr(Schema.String).annotate({
                  description:
                    'Null if valid. If the DNS record is invalid, this will explain why.',
                }),
                valid: Schema.Literals([true, false]).annotate({
                  description: 'Indicates if the DNS record is valid.',
                }),
              }).annotate({ description: 'The DNS record created to verify the branded link.' }),
            ),
          }).annotate({
            description:
              'The individual validation results for each of the DNS records associated with this branded link.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinksLinkIdSubuser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          link_id: Schema.Number.check(Schema.isInt()),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The username of the subuser account that you want to associate the branded link with.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkBranding200ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
