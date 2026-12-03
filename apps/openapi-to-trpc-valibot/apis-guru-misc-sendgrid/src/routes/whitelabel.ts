import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.pipe(
        v.object({
          domain_id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The ID of your SendGrid domain record.'),
          ),
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The email address to send the DNS information to.'),
          ),
          link_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
          message: v.pipe(
            v.optional(v.string(), 'Please set these DNS records in our hosting solution.'),
            v.description(
              'A custom text block to include in the email body sent with the records.',
            ),
          ),
        }),
        v.metadata({
          examples: [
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          exclude_subusers: v.boolean(),
          username: v.string(),
          domain: v.string(),
        }),
      ),
    )
    .output(DomainAuthentication200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomains: t.procedure
    .input(
      v.pipe(
        v.object({
          automatic_security: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
              ),
            ),
          ),
          custom_dkim_selector: v.optional(
            v.pipe(
              v.string(),
              v.description('Add a custom DKIM selector. Accepts three letters or numbers.'),
            ),
          ),
          custom_spf: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
              ),
            ),
          ),
          default: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
              ),
            ),
          ),
          domain: v.pipe(v.string(), v.description('Domain being authenticated.')),
          ips: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
              ),
            ),
          ),
          subdomain: v.optional(
            v.pipe(
              v.string(),
              v.description('The subdomain to use for this authenticated domain.'),
            ),
          ),
          username: v.optional(
            v.pipe(v.string(), v.description('The username associated with this domain.')),
          ),
        }),
        v.metadata({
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
      ),
    )
    .output(AuthenticationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsDefault: t.procedure
    .input(v.partial(v.object({ domain: v.string() })))
    .output(DomainAuthentication200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsSubuser: t.procedure
    .input(v.object({ username: v.string() }))
    .output(DomainAuthenticationDomainSpfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsSubuser: t.procedure
    .input(v.partial(v.object({ username: v.string() })))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsDomainId: t.procedure
    .input(v.object({ domain_id: v.string() }))
    .output(AuthenticationDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsDomainId: t.procedure
    .input(v.object({ domain_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhitelabelDomainsDomainId: t.procedure
    .input(
      v.object({
        domain_id: v.string(),
        custom_spf: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether to generate a custom SPF record for manual security.'),
        ),
        default: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether this is the default authenticated domain.'),
        ),
      }),
    )
    .output(DomainAuthentication200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsDomainIdSubuser: t.procedure
    .input(
      v.object({
        domain_id: v.pipe(v.number(), v.integer()),
        username: v.pipe(
          v.string(),
          v.description('Username to associate with the authenticated domain.'),
        ),
      }),
    )
    .output(DomainAuthenticationDomainSpfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsIdIps: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        ip: v.pipe(
          v.string(),
          v.description(
            'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
          ),
        ),
      }),
    )
    .output(DomainAuthenticationDomainSpfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsIdIpsIp: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), ip: v.string() }))
    .output(DomainAuthenticationDomainSpfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsIdValidate: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of the authenticated domain.'),
          ),
          valid: v.pipe(
            v.boolean(),
            v.description('Indicates if this is a valid authenticated domain.'),
          ),
          validation_results: v.pipe(
            v.partial(
              v.object({
                dkim1: v.pipe(
                  v.partial(
                    v.object({
                      reason: v.nullable(v.string()),
                      valid: v.pipe(
                        v.boolean(),
                        v.description('Indicates if the DNS record is valid.'),
                      ),
                    }),
                  ),
                  v.description('A DNS record for this authenticated domain.'),
                ),
                dkim2: v.pipe(
                  v.partial(
                    v.object({
                      reason: v.nullable(v.string()),
                      valid: v.pipe(
                        v.boolean(),
                        v.description('Indicates if the DNS record is valid.'),
                      ),
                    }),
                  ),
                  v.description('A DNS record for this authenticated domain.'),
                ),
                mail_cname: v.pipe(
                  v.partial(
                    v.object({
                      reason: v.pipe(
                        v.nullable(v.string()),
                        v.description('The reason this record is invalid.'),
                      ),
                      valid: v.pipe(
                        v.boolean(),
                        v.description('Indicates if this DNS record is valid.'),
                      ),
                    }),
                  ),
                  v.description('The CNAME record for the authenticated domain.'),
                ),
                spf: v.pipe(
                  v.partial(
                    v.object({
                      reason: v.nullable(v.string()),
                      valid: v.pipe(
                        v.boolean(),
                        v.description('Indicates if the SPF record is valid.'),
                      ),
                    }),
                  ),
                  v.description('The SPF record for the authenticated domain.'),
                ),
              }),
            ),
            v.description(
              'The individual DNS records that are checked when validating, including the reason for any invalid DNS records.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelIps: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          ip: v.string(),
        }),
      ),
    )
    .output(v.array(ReverseDnsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelIps: t.procedure
    .input(
      v.pipe(
        v.object({
          domain: v.pipe(
            v.string(),
            v.description(
              'The root, or sending, domain that will be used to send message from the IP address.',
            ),
          ),
          ip: v.pipe(
            v.string(),
            v.description('The IP address for which you want to set up reverse DNS.'),
          ),
          subdomain: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }],
        }),
      ),
    )
    .output(ReverseDnsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelIpsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ReverseDnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelIpsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelIpsIdValidate: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the reverse DNS record.'),
        ),
        valid: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('Indicates if the reverse DNS record is valid.'),
        ),
        validation_results: v.pipe(
          v.partial(
            v.object({
              a_record: v.object({
                reason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
                  ),
                ),
                valid: v.pipe(
                  v.union([v.literal(true), v.literal(false)]),
                  v.description('Indicates if the reverse DNS record could be validated.'),
                ),
              }),
            }),
          ),
          v.description('The specific results of the validation.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinks: t.procedure
    .input(v.partial(v.object({ limit: v.pipe(v.number(), v.integer()) })))
    .output(v.array(LinkBranding200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinks: t.procedure
    .input(
      v.pipe(
        v.object({
          default: v.optional(
            v.pipe(
              v.union([v.literal(true), v.literal(false)]),
              v.description(
                'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
              ),
            ),
          ),
          domain: v.pipe(
            v.string(),
            v.description(
              'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
            ),
          ),
          subdomain: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
              ),
            ),
          ),
        }),
        v.metadata({ examples: [{ default: true, domain: 'example.com', subdomain: 'mail' }] }),
      ),
    )
    .output(LinkBranding200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksDefault: t.procedure
    .input(v.partial(v.object({ domain: v.string() })))
    .output(LinkBranding200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksSubuser: t.procedure
    .input(v.object({ username: v.string() }))
    .output(LinkBranding200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelLinksSubuser: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(LinkBranding200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelLinksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhitelabelLinksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        default: v.optional(
          v.pipe(
            v.union([v.literal(true), v.literal(false)]),
            v.description(
              'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
            ),
          ),
        ),
      }),
    )
    .output(LinkBranding200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinksIdValidate: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the branded link.')),
        valid: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('Indicates if the link branding is valid.'),
        ),
        validation_results: v.pipe(
          v.object({
            domain_cname: v.pipe(
              v.object({
                reason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
                  ),
                ),
                valid: v.pipe(
                  v.union([v.literal(true), v.literal(false)]),
                  v.description('Indicates if this DNS record is valid.'),
                ),
              }),
              v.description(
                'The DNS record generated for the sending domain used for this branded link.',
              ),
            ),
            owner_cname: v.optional(
              v.pipe(
                v.object({
                  reason: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Null if valid. If the DNS record is invalid, this will explain why.',
                    ),
                  ),
                  valid: v.pipe(
                    v.union([v.literal(true), v.literal(false)]),
                    v.description('Indicates if the DNS record is valid.'),
                  ),
                }),
                v.description('The DNS record created to verify the branded link.'),
              ),
            ),
          }),
          v.description(
            'The individual validation results for each of the DNS records associated with this branded link.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinksLinkIdSubuser: t.procedure
    .input(
      v.object({
        link_id: v.pipe(v.number(), v.integer()),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The username of the subuser account that you want to associate the branded link with.',
            ),
          ),
        ),
      }),
    )
    .output(LinkBranding200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
