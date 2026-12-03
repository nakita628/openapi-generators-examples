import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuthenticationDomainSchema,
  DomainAuthentication200ResponseSchema,
  DomainAuthenticationDomainSpfSchema,
  LinkBranding200ResponseSchema,
  ReverseDnsSchema,
} from '../components'

export const postWhitelabelDnsEmail = os
  .route({
    method: 'POST',
    path: '/whitelabel/dns/email',
    tags: ['Email CNAME records'],
    summary: 'Email DNS records to a co-worker',
    description:
      '**This endpoint is used to share DNS records with a colleagues**\n\nUse this endpoint to send SendGrid-generated DNS record information to a co-worker so they can enter it into your DNS provider to validate your domain and link branding. \n\nWhat type of records are sent will depend on whether you have chosen Automated Security or not. When using Automated Security, SendGrid provides you with three CNAME records. If you turn Automated Security off, you are instead given TXT and MX records.\n\nIf you pass a `link_id` to this endpoint, the generated email will supply the DNS records necessary to complete [Link Branding](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-link-branding/) setup. If you pass a `domain_id` to this endpoint, the generated email will supply the DNS records needed to complete [Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/). Passing both IDs will generate an email with the records needed to complete both setup steps.\n\nYou can retrieve all your domain IDs from the returned `id` fields for each domain using the "List all authenticated domains" endpoint. You can retrieve all of your link IDs using the "Retrieve all branded links" endpoint.',
    successStatus: 204,
  })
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
          v.description('A custom text block to include in the email body sent with the records.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelDomains = os
  .route({
    method: 'GET',
    path: '/whitelabel/domains',
    tags: ['Domain Authentication'],
    summary: 'List all authenticated domains',
    description:
      '**This endpoint allows you to retrieve a list of all domains you have authenticated.**',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      exclude_subusers: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      username: v.optional(v.string()),
      domain: v.optional(v.string()),
    }),
  )
  .output(DomainAuthentication200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhitelabelDomains = os
  .route({
    method: 'POST',
    path: '/whitelabel/domains',
    tags: ['Domain Authentication'],
    summary: 'Authenticate a domain',
    description:
      '**This endpoint allows you to authenticate a domain.**\n\nIf you are authenticating a domain for a subuser, you have two options:\n1. Use the "username" parameter. This allows you to authenticate a domain on behalf of your subuser. This means the subuser is able to see and modify the authenticated domain.\n2. Use the Association workflow (see Associate Domain section). This allows you to authenticate a domain created by the parent to a subuser. This means the subuser will default to the assigned domain, but will not be able to see or modify that authenticated domain. However, if the subuser authenticates their own domain it will overwrite the assigned domain.',
    successStatus: 201,
  })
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
          v.pipe(v.string(), v.description('The subdomain to use for this authenticated domain.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelDomainsDefault = os
  .route({
    method: 'GET',
    path: '/whitelabel/domains/default',
    tags: ['Domain Authentication'],
    summary: 'Get the default authentication',
    description:
      '**This endpoint allows you to retrieve the default authentication for a domain.**\n\nWhen creating or updating a domain authentication, you can set the domain as a default. The default domain will be used to send all mail. If you have multiple authenticated domains, the authenticated domain matching the domain of the From address will be used, and the default will be overridden.\n\nThis endpoint will return a default domain and its details only if a default is set. You are not required to set a default. If you do not set a default domain, this endpoint will return general information about your domain authentication status.',
  })
  .input(v.object({ domain: v.optional(v.string()) }))
  .output(DomainAuthentication200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelDomainsSubuser = os
  .route({
    method: 'GET',
    path: '/whitelabel/domains/subuser',
    tags: ['Domain Authentication'],
    summary: 'List the authenticated domain associated with the given user.',
    description:
      "**This endpoint allows you to retrieve all of the authenticated domains that have been assigned to a specific subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
  })
  .input(v.object({ username: v.string() }))
  .output(DomainAuthenticationDomainSpfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWhitelabelDomainsSubuser = os
  .route({
    method: 'DELETE',
    path: '/whitelabel/domains/subuser',
    tags: ['Domain Authentication'],
    summary: 'Disassociate an authenticated domain from a given user.',
    description:
      "**This endpoint allows you to disassociate a specific authenticated domain from a subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
    successStatus: 204,
  })
  .input(v.object({ username: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelDomainsDomainId = os
  .route({
    method: 'GET',
    path: '/whitelabel/domains/{domain_id}',
    tags: ['Domain Authentication'],
    summary: 'Retrieve an authenticated domain',
    description: '**This endpoint allows you to retrieve a specific authenticated domain.**',
  })
  .input(v.object({ domain_id: v.string() }))
  .output(AuthenticationDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWhitelabelDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/whitelabel/domains/{domain_id}',
    tags: ['Domain Authentication'],
    summary: 'Delete an authenticated domain.',
    description: '**This endpoint allows you to delete an authenticated domain.**',
    successStatus: 204,
  })
  .input(v.object({ domain_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWhitelabelDomainsDomainId = os
  .route({
    method: 'PATCH',
    path: '/whitelabel/domains/{domain_id}',
    tags: ['Domain Authentication'],
    summary: 'Update an authenticated domain',
    description: '**This endpoint allows you to update the settings for an authenticated domain.**',
  })
  .input(
    v.object({
      domain_id: v.string(),
      custom_spf: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether to generate a custom SPF record for manual security.'),
        ),
      ),
      default: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether this is the default authenticated domain.'),
        ),
      ),
    }),
  )
  .output(DomainAuthentication200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhitelabelDomainsDomainIdSubuser = os
  .route({
    method: 'POST',
    path: '/whitelabel/domains/{domain_id}/subuser',
    tags: ['Domain Authentication'],
    summary: 'Associate an authenticated domain with a given user.',
    description:
      "**This endpoint allows you to associate a specific authenticated domain with a subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
    successStatus: 201,
  })
  .input(
    v.object({
      domain_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      username: v.pipe(
        v.string(),
        v.description('Username to associate with the authenticated domain.'),
      ),
    }),
  )
  .output(DomainAuthenticationDomainSpfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhitelabelDomainsIdIps = os
  .route({
    method: 'POST',
    path: '/whitelabel/domains/{id}/ips',
    tags: ['Domain Authentication'],
    summary: 'Add an IP to an authenticated domain',
    description: '**This endpoint allows you to add an IP address to an authenticated domain.**',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ip: v.pipe(
        v.string(),
        v.description(
          'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
        ),
      ),
    }),
  )
  .output(DomainAuthenticationDomainSpfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWhitelabelDomainsIdIpsIp = os
  .route({
    method: 'DELETE',
    path: '/whitelabel/domains/{id}/ips/{ip}',
    tags: ['Domain Authentication'],
    summary: 'Remove an IP from an authenticated domain.',
    description:
      "**This endpoint allows you to remove an IP address from that domain's authentication.**",
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ip: v.string(),
    }),
  )
  .output(DomainAuthenticationDomainSpfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhitelabelDomainsIdValidate = os
  .route({
    method: 'POST',
    path: '/whitelabel/domains/{id}/validate',
    tags: ['Domain Authentication'],
    summary: 'Validate a domain authentication.',
    description:
      '**This endpoint allows you to validate an authenticated domain. If it fails, it will return an error message describing why the domain could not be validated.**',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelIps = os
  .route({
    method: 'GET',
    path: '/whitelabel/ips',
    tags: ['Reverse DNS'],
    summary: 'Retrieve all reverse DNS records',
    description:
      '**This endpoint allows you to retrieve all of the Reverse DNS records created by this account.**\n\nYou may include a search key by using the `ip` query string parameter. This enables you to perform a prefix search for a given IP segment (e.g., `?ip="192."`).\n\nUse the `limit` query string parameter to reduce the number of records returned. All records will be returned if you have fewer records than the specified limit.\n\nThe `offset` query string parameter allows you to specify a non-zero index from which records will be returned. For example, if you have ten records, `?offset=5` will return the last five records (at indexes 5 through 9). The list starts at index zero.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ip: v.optional(v.string()),
    }),
  )
  .output(v.array(ReverseDnsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhitelabelIps = os
  .route({
    method: 'POST',
    path: '/whitelabel/ips',
    tags: ['Reverse DNS'],
    summary: 'Set up reverse DNS',
    description: '**This endpoint allows you to set up reverse DNS.**',
    successStatus: 201,
  })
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
      v.metadata({ examples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }] }),
    ),
  )
  .output(ReverseDnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelIpsId = os
  .route({
    method: 'GET',
    path: '/whitelabel/ips/{id}',
    tags: ['Reverse DNS'],
    summary: 'Retrieve a reverse DNS record',
    description:
      '**This endpoint allows you to retrieve a reverse DNS record.**\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
  })
  .input(v.object({ id: v.string() }))
  .output(ReverseDnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWhitelabelIpsId = os
  .route({
    method: 'DELETE',
    path: '/whitelabel/ips/{id}',
    tags: ['Reverse DNS'],
    summary: 'Delete a reverse DNS record',
    description:
      '**This endpoint allows you to delete a reverse DNS record.**\n\nA call to this endpoint will respond with a 204 status code if the deletion was successful.\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhitelabelIpsIdValidate = os
  .route({
    method: 'POST',
    path: '/whitelabel/ips/{id}/validate',
    tags: ['Reverse DNS'],
    summary: 'Validate a reverse DNS record',
    description:
      '**This endpoint allows you to validate a reverse DNS record.**\n\nAlways check the `valid` property of the response’s `validation_results.a_record` object. This field will indicate whether it was possible to validate the reverse DNS record. If the `validation_results.a_record.valid` is `false`, this indicates only that Twilio SendGrid could not determine the validity your reverse DNS record — it may still be valid.\n\nIf validity couldn’t be determined, you can check the value of `validation_results.a_record.reason` to find out why.\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelLinks = os
  .route({
    method: 'GET',
    path: '/whitelabel/links',
    tags: ['Link branding'],
    summary: 'Retrieve all branded links',
    description:
      '**This endpoint allows you to retrieve all branded links**.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(LinkBranding200ResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhitelabelLinks = os
  .route({
    method: 'POST',
    path: '/whitelabel/links',
    tags: ['Link branding'],
    summary: 'Create a branded link',
    description:
      '**This endpoint allows you to create a new branded link.**\n\nTo create the link branding, supply the root domain and, optionally, the subdomain — these go into separate fields in your request body. The root domain should match your FROM email address. If you provide a  subdomain, it must be different from the subdomain you used for authenticating your domain.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelLinksDefault = os
  .route({
    method: 'GET',
    path: '/whitelabel/links/default',
    tags: ['Link branding'],
    summary: 'Retrieve the default branded link',
    description:
      '**This endpoint allows you to retrieve the default branded link.**\n\nThe default branded link is the actual URL to be used when sending messages. If you have more than one branded link, the default is determined by the following order:\n\n* The validated branded link marked as `default` (set when you call the "Create a branded link" endpoint or by calling the "Update a branded link" endpoint on an existing link)\n* Legacy branded links (migrated from the whitelabel wizard)\n* Default SendGrid-branded links (i.e., `100.ct.sendgrid.net`)\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
  })
  .input(v.object({ domain: v.optional(v.string()) }))
  .output(LinkBranding200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelLinksSubuser = os
  .route({
    method: 'GET',
    path: '/whitelabel/links/subuser',
    tags: ['Link branding'],
    summary: "Retrieve a subuser's branded link",
    description:
      "**This endpoint allows you to retrieve the branded link associated with a subuser.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and then validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).",
  })
  .input(v.object({ username: v.string() }))
  .output(LinkBranding200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWhitelabelLinksSubuser = os
  .route({
    method: 'DELETE',
    path: '/whitelabel/links/subuser',
    tags: ['Link branding'],
    summary: 'Disassociate a branded link from a subuser',
    description:
      "**This endpoint allows you to take a branded link away from a subuser.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).\n\nYour request will receive a response with a 204 status code if the disassociation was successful.",
    successStatus: 204,
  })
  .input(v.object({ username: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhitelabelLinksId = os
  .route({
    method: 'GET',
    path: '/whitelabel/links/{id}',
    tags: ['Link branding'],
    summary: 'Retrieve a branded link',
    description:
      '**This endpoint allows you to retrieve a specific branded link by providing its ID.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(LinkBranding200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWhitelabelLinksId = os
  .route({
    method: 'DELETE',
    path: '/whitelabel/links/{id}',
    tags: ['Link branding'],
    summary: 'Delete a branded link',
    description:
      '**This endpoint allows you to delete a branded link.**\n\nYour request will receive a response with a 204 status code if the deletion was successful. The call does not return the link\'s details, so if you wish to record these make sure you call the  "Retrieve a branded link" endpoint *before* you request its deletion.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWhitelabelLinksId = os
  .route({
    method: 'PATCH',
    path: '/whitelabel/links/{id}',
    tags: ['Link branding'],
    summary: 'Update a branded link',
    description:
      "**This endpoint allows you to update a specific branded link. You can use this endpoint to change a branded link's default status.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.",
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhitelabelLinksIdValidate = os
  .route({
    method: 'POST',
    path: '/whitelabel/links/{id}/validate',
    tags: ['Link branding'],
    summary: 'Validate a branded link',
    description:
      '**This endpoint allows you to validate a branded link.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWhitelabelLinksLinkIdSubuser = os
  .route({
    method: 'POST',
    path: '/whitelabel/links/{link_id}/subuser',
    tags: ['Link branding'],
    summary: 'Associate a branded link with a subuser',
    description:
      "**This endpoint allows you to associate a branded link with a subuser account.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).",
  })
  .input(
    v.object({
      link_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
