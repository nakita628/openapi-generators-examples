import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSenders = os
  .route({
    method: 'GET',
    path: '/senders',
    tags: ['Senders'],
    summary: 'Get email senders',
    description:
      'Retrieves a list of all email senders from your Brevo account with optional filtering.\n\n**Use this to:**\n- Get all available senders for email campaign setup\n- Find sender details including ID, name, and email address\n- Filter senders by IP address for dedicated IP users\n- Filter senders by domain for domain-specific configurations\n- Monitor sender configuration and status\n\n**Key information returned:**\n- Sender details (ID, name, email address)\n- Sender status and verification information\n- Associated IP addresses and domains (for dedicated IP accounts)\n- Sender configuration settings\n\n**Important considerations:**\n- Standard accounts show empty IP arrays, dedicated IP accounts show IP assignments\n- Filtering by IP only available for accounts with dedicated IPs\n- Domain filtering helps organize senders by business units or brands\n- Sender status indicates if sender is active and ready for campaign use\n- Email verification required before sender can be used in campaigns\n',
    successDescription: 'List of senders retrieved successfully',
  })
  .input(v.object({ ip: v.optional(v.string()), domain: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        senders: v.pipe(
          v.array(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Status of sender (true=activated, false=deactivated)'),
                v.metadata({ examples: [true] }),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('From Email associated to the sender'),
                v.metadata({ examples: ['support@example.com'] }),
              ),
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Id of the sender'),
                v.metadata({ examples: [1] }),
              ),
              ips: v.pipe(
                v.array(
                  v.object({
                    domain: v.pipe(
                      v.string(),
                      v.description('Domain of the IP'),
                      v.metadata({ examples: ['example.com'] }),
                    ),
                    ip: v.pipe(
                      v.string(),
                      v.description('Dedicated IP available in your account'),
                      v.metadata({ examples: ['203.0.113.100'] }),
                    ),
                    weight: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Weight of the IP for this sender'),
                      v.metadata({ examples: [50] }),
                    ),
                  }),
                ),
                v.description(
                  'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('From Name associated to the sender'),
                v.metadata({ examples: ['Support Team'] }),
              ),
            }),
          ),
          v.description('List of the senders available in your account'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSenders = os
  .route({
    method: 'POST',
    path: '/senders',
    tags: ['Senders'],
    summary: 'Create email sender',
    description:
      'Creates a new email sender in your Brevo account.\n\n**Use this to:**\n- Add new senders for email campaigns\n- Configure sender identity (name and email)\n- Associate dedicated IPs with the sender (for dedicated IP accounts)\n- Set up domain-based sender configurations\n\n**Key information returned:**\n- Created sender ID\n- DKIM and SPF configuration status\n- Success confirmation\n\n**Important considerations:**\n- Verification email sent to specified sender address\n- DKIM and SPF configuration affects deliverability\n- Dedicated IP accounts require IP association during creation\n- IP weights must sum to 100 when specified\n- Sender must be verified before use in campaigns\n',
    successStatus: 201,
    successDescription: 'Sender created successfully',
  })
  .input(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          'From email to use for the sender. A verification email will be\nsent to this address.',
        ),
        v.metadata({ examples: ['support@example.com'] }),
      ),
      ips: v.optional(
        v.pipe(
          v.array(
            v.object({
              domain: v.pipe(
                v.string(),
                v.description('Domain of the IP'),
                v.metadata({ examples: ['example.com'] }),
              ),
              ip: v.pipe(
                v.string(),
                v.description('Dedicated IP available in your account'),
                v.metadata({ examples: ['203.0.113.100'] }),
              ),
              weight: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(100n),
                  ),
                  v.description(
                    "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                  ),
                  v.metadata({ examples: [50] }),
                ),
              ),
            }),
          ),
          v.description(
            '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
          ),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('From Name to use for the sender'),
        v.metadata({ examples: ['Support Team'] }),
      ),
    }),
  )
  .output(
    v.object({
      dkimError: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the Sender created'),
        v.metadata({ examples: [15] }),
      ),
      spfError: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSendersDomains = os
  .route({
    method: 'GET',
    path: '/senders/domains',
    tags: ['Domains'],
    summary: 'Get the list of all sender domains',
    description:
      'Retrieves all domains associated with the account.\n\nUse this to:\n- List all domains\n- Verify domain existence\n- Check domain authentication and verification status\n- Monitor domain configuration and provider information\n- Review domain creation history and ownership\n\nKey information returned:\n- Domain details (ID, name, authentication status)\n- Verification and authentication states\n- Associated IP addresses and DNS providers\n- Creator information and creation timestamps\n- Pagination information for large domain lists',
    successDescription: 'List of domains retrieved successfully',
  })
  .output(
    v.object({
      domains: v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('Unique identifier of the domain'),
              v.metadata({ examples: ['67e57b40130375f045064c45'] }),
            ),
            domain_name: v.pipe(
              v.string(),
              v.description('Domain name'),
              v.metadata({ examples: ['mycompany.com'] }),
            ),
            authenticated: v.pipe(
              v.boolean(),
              v.description(
                'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
              ),
              v.metadata({ examples: [true] }),
            ),
            verified: v.pipe(
              v.boolean(),
              v.description('Status of domain verification (true=verified, false=non\nverified)'),
              v.metadata({ examples: [true] }),
            ),
            ip: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('Dedicated IP associated with domain (null if none)'),
                v.metadata({ examples: ['192.168.1.100'] }),
              ),
            ),
            provider: v.pipe(
              v.string(),
              v.description('DNS provider for the domain'),
              v.metadata({ examples: ['Cloudflare'] }),
            ),
            creator: v.pipe(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description("Creator's user ID"),
                  v.metadata({ examples: ['62e4fce597550d0b0177cb0c'] }),
                ),
                email: v.pipe(
                  v.string(),
                  v.description("Creator's email address"),
                  v.metadata({ examples: ['admin@mycompany.com'] }),
                ),
                creationDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Domain creation date'),
                  v.metadata({ examples: ['2025-03-27T16:22:24+00:00'] }),
                ),
              }),
              v.description('Information about who created the domain'),
            ),
          }),
        ),
        v.description('List of the domains available in your account'),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of domains'),
        v.metadata({ examples: [23] }),
      ),
      current_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Current page number'),
        v.metadata({ examples: [1] }),
      ),
      total_pages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of pages'),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendersDomains = os
  .route({
    method: 'POST',
    path: '/senders/domains',
    tags: ['Domains'],
    summary: 'Create a new sender domain',
    description:
      'Creates a new domain in Brevo.\n\nUse this to:\n- Add new domains for sending emails\n- Set up domain authentication for better deliverability\n- Configure DNS records for email authentication\n- Establish domain-based sender identities\n\nKey information returned:\n- Created domain ID and configuration\n- Required DNS records for authentication\n- Domain provider detection results\n- Setup instructions and next steps',
    successDescription: 'Domain created successfully',
  })
  .input(
    v.object({
      name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
        v.description('Domain name to be added'),
        v.metadata({ examples: ['mycompany.com'] }),
      ),
    }),
  )
  .output(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the Domain created'),
        v.metadata({ examples: [5] }),
      ),
      domain_name: v.pipe(
        v.string(),
        v.description('Domain name'),
        v.metadata({ examples: ['mycompany.com'] }),
      ),
      domain_provider: v.optional(
        v.pipe(
          v.string(),
          v.description('Detected domain provider'),
          v.metadata({ examples: ['Cloudflare'] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('Success message with next steps'),
        v.metadata({
          examples: ['Domain added successfully. To authenticate it, add following DNS records'],
        }),
      ),
      dns_records: v.optional(
        v.pipe(
          v.object({
            brevo_code: v.pipe(
              v.object({
                host_name: v.pipe(
                  v.string(),
                  v.description('DNS record hostname'),
                  v.metadata({ examples: ['@'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('DNS record type'),
                  v.metadata({ examples: ['TXT'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('DNS record value'),
                  v.metadata({ examples: ['brevo-code=abc123def456'] }),
                ),
                status: v.pipe(
                  v.boolean(),
                  v.description('Whether the record is properly configured'),
                  v.metadata({ examples: [false] }),
                ),
              }),
              v.description('Brevo verification code record'),
            ),
            dkim_record: v.pipe(
              v.object({
                host_name: v.pipe(
                  v.string(),
                  v.description('DNS record hostname'),
                  v.metadata({ examples: ['mail._domainkey'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('DNS record type'),
                  v.metadata({ examples: ['TXT'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('DNS record value'),
                  v.metadata({ examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'] }),
                ),
                status: v.pipe(
                  v.boolean(),
                  v.description('Whether the record is properly configured'),
                  v.metadata({ examples: [false] }),
                ),
              }),
              v.description('DKIM authentication record'),
            ),
            dmarc_record: v.pipe(
              v.object({
                host_name: v.pipe(
                  v.string(),
                  v.description('DNS record hostname'),
                  v.metadata({ examples: ['_dmarc'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('DNS record type'),
                  v.metadata({ examples: ['TXT'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('DNS record value'),
                  v.metadata({ examples: ['v=DMARC1; p=none; rua=mailto:dmarc@mycompany.com'] }),
                ),
                status: v.pipe(
                  v.boolean(),
                  v.description('Whether the record is properly configured'),
                  v.metadata({ examples: [false] }),
                ),
              }),
              v.description('DMARC policy record'),
            ),
          }),
          v.description('DNS records required for domain authentication'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSendersDomainsDomainName = os
  .route({
    method: 'GET',
    path: '/senders/domains/{domainName}',
    tags: ['Domains'],
    summary: 'Get a sender domain configuration',
    description:
      'Retrieves configuration of a specific domain, to know if the domain is valid or not.\n\nUse this to:\n- Check domain configuration\n- Validate a domain configuration\n- Monitor DNS record status\n- Troubleshoot authentication issues\n\nKey information returned:\n- Domain verification and authentication status\n- DNS records configuration and validation status\n- Detailed authentication requirements',
    successDescription: 'Domain configuration retrieved successfully',
  })
  .input(v.object({ domainName: v.string() }))
  .output(
    v.object({
      domain: v.pipe(
        v.string(),
        v.description('Domain name'),
        v.metadata({ examples: ['mycompany.com'] }),
      ),
      verified: v.pipe(
        v.boolean(),
        v.description('Status of domain verification (true=verified, false=non\nverified)'),
        v.metadata({ examples: [true] }),
      ),
      authenticated: v.pipe(
        v.boolean(),
        v.description(
          'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
        ),
        v.metadata({ examples: [false] }),
      ),
      dns_records: v.pipe(
        v.object({
          brevo_code: v.pipe(
            v.object({
              host_name: v.pipe(
                v.string(),
                v.description('DNS record hostname'),
                v.metadata({ examples: ['@'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('DNS record type'),
                v.metadata({ examples: ['TXT'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('DNS record value'),
                v.metadata({ examples: ['brevo-code=abc123def456'] }),
              ),
              status: v.pipe(
                v.boolean(),
                v.description('Whether the record is properly configured'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description('Brevo verification code record'),
          ),
          dkim_record: v.pipe(
            v.object({
              host_name: v.pipe(
                v.string(),
                v.description('DNS record hostname'),
                v.metadata({ examples: ['mail._domainkey'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('DNS record type'),
                v.metadata({ examples: ['TXT'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('DNS record value'),
                v.metadata({ examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'] }),
              ),
              status: v.pipe(
                v.boolean(),
                v.description('Whether the record is properly configured'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description('DKIM authentication record'),
          ),
          dmarc_record: v.pipe(
            v.object({
              host_name: v.pipe(
                v.string(),
                v.description('DNS record hostname'),
                v.metadata({ examples: ['_dmarc'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('DNS record type'),
                v.metadata({ examples: ['TXT'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('DNS record value'),
                v.metadata({
                  examples: ['v=DMARC1; p=quarantine; rua=mailto:dmarc@mycompany.com'],
                }),
              ),
              status: v.pipe(
                v.boolean(),
                v.description('Whether the record is properly configured'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description('DMARC policy record'),
          ),
        }),
        v.description('DNS records configuration and status'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSendersDomainsDomainName = os
  .route({
    method: 'DELETE',
    path: '/senders/domains/{domainName}',
    tags: ['Domains'],
    summary: 'Delete a sender domain',
    description:
      'Deletes a domain from Brevo.\n\nUse this to:\n- Remove existing domains\n- Clean up unused domain configurations\n- Remove test domains\n\nKey information returned:\n- Success confirmation message',
    successDescription: 'Domain deleted successfully',
  })
  .input(v.object({ domainName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSendersDomainsDomainNameAuthenticate = os
  .route({
    method: 'PUT',
    path: '/senders/domains/{domainName}/authenticate',
    tags: ['Domains'],
    summary: 'Authenticate a sender domain',
    description:
      'Authenticates a specific domain.\n\nUse this to:\n- Authenticate a domain\n- Verify DNS record configuration\n- Complete domain setup for sending\n- Enable domain for email authentication\n\nKey information returned:\n- Authentication success confirmation\n- Domain readiness status for email sending',
    successDescription: 'Domain authenticated successfully',
  })
  .input(v.object({ domainName: v.string() }))
  .output(
    v.object({
      domain_name: v.pipe(
        v.string(),
        v.description('Domain name that was authenticated'),
        v.metadata({ examples: ['mycompany.com'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Success message confirming authentication'),
        v.metadata({ examples: ['Domain has been authenticated successfully.'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSendersIps = os
  .route({
    method: 'GET',
    path: '/senders/ips',
    tags: ['Senders'],
    summary: 'Get all the dedicated IPs for your account',
    description:
      'Retrieves all dedicated IPs associated with your Brevo account.\n\nUse this to:\n- List all your dedicated IPs\n- Check the status of your dedicated IPs (active/inactive)\n- Find IP addresses and associated domains for configuration purposes\n- Monitor your IP reputation and deliverability\n- Verify available IPs for sender configuration\n\nKey information returned:\n- IP ID and address\n- Associated domain\n- Active status\n- IP configuration details',
    successDescription: 'List of dedicated IPs retrieved successfully',
  })
  .output(
    v.object({
      ips: v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the dedicated IP'),
              v.metadata({ examples: [1] }),
            ),
            active: v.pipe(
              v.boolean(),
              v.description('Status of the IP (true=active, false=inactive)'),
              v.metadata({ examples: [true] }),
            ),
            domain: v.pipe(
              v.string(),
              v.description('Domain associated to the IP'),
              v.metadata({ examples: ['mailing.enterprise.com'] }),
            ),
            ip: v.pipe(
              v.string(),
              v.description('Dedicated IP address'),
              v.metadata({ examples: ['192.168.1.100'] }),
            ),
          }),
        ),
        v.description(
          'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSendersSenderId = os
  .route({
    method: 'PUT',
    path: '/senders/{senderId}',
    tags: ['Senders'],
    summary: 'Update a sender',
    description:
      "Updates an existing email sender's configuration.\n\nUse this to:\n- Modify sender display name or email address\n- Update dedicated IP associations\n- Change sender configuration settings\n- Correct sender information\n\nKey information returned:\n- Success confirmation\n- Updated sender details",
    successStatus: 204,
    successDescription: 'Sender updated successfully',
  })
  .input(
    v.object({
      senderId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      email: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('From Email to update the sender'),
          v.metadata({ examples: ['newsupport@mycompany.com'] }),
        ),
      ),
      ips: v.optional(
        v.pipe(
          v.array(
            v.object({
              domain: v.pipe(
                v.string(),
                v.description('Domain of the IP'),
                v.metadata({ examples: ['mycompany.com'] }),
              ),
              ip: v.pipe(
                v.string(),
                v.description('Dedicated IP available in your account'),
                v.metadata({ examples: ['192.168.1.100'] }),
              ),
              weight: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(100n),
                  ),
                  v.description(
                    "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                  ),
                  v.metadata({ examples: [50] }),
                ),
              ),
            }),
          ),
          v.description(
            '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('From Name to update the sender'),
          v.metadata({ examples: ['Support Team'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSendersSenderId = os
  .route({
    method: 'DELETE',
    path: '/senders/{senderId}',
    tags: ['Senders'],
    summary: 'Delete a sender',
    description:
      'Deletes an email sender from your Brevo account.\n\nUse this to:\n- Remove senders that are no longer needed\n- Clean up sender configurations\n- Remove duplicate or test senders\n\nKey information returned:\n- Success confirmation message',
    successStatus: 204,
    successDescription: 'Sender deleted successfully',
  })
  .input(
    v.object({
      senderId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSendersSenderIdIps = os
  .route({
    method: 'GET',
    path: '/senders/{senderId}/ips',
    tags: ['Senders'],
    summary: 'Get all the dedicated IPs for a specific sender',
    description:
      'Retrieves the dedicated IPs associated with a specific sender.\n\nUse this to:\n- Check IP configuration for a sender\n- Verify dedicated IP associations\n- Get IP details for troubleshooting\n- Monitor sender IP configuration\n\nKey information returned:\n- List of associated dedicated IPs\n- IP addresses and domain configurations\n- IP status and settings',
    successDescription: 'List of dedicated IPs retrieved successfully',
  })
  .input(
    v.object({
      senderId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(
    v.object({
      ips: v.pipe(
        v.array(
          v.object({
            domain: v.pipe(
              v.string(),
              v.description('Domain associated to the IP'),
              v.metadata({ examples: ['mailing.enterprise.com'] }),
            ),
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('ID of the dedicated IP'),
              v.metadata({ examples: [3] }),
            ),
            ip: v.pipe(
              v.string(),
              v.description('Dedicated IP address'),
              v.metadata({ examples: ['192.168.1.100'] }),
            ),
            weight: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Weight of the IP for this sender'),
              v.metadata({ examples: [75] }),
            ),
          }),
        ),
        v.description(
          'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSendersSenderIdValidate = os
  .route({
    method: 'PUT',
    path: '/senders/{senderId}/validate',
    tags: ['Senders'],
    summary: 'Validate a sender using OTP',
    description:
      'Validates a sender using the OTP (One-Time Password) received via email.\n\nUse this to:\n- Complete sender verification process\n- Activate a newly created sender\n- Verify ownership of the sender email address\n- Enable the sender for use in email campaigns\n\nKey information returned:\n- Success confirmation of sender verification\n- Sender activation status',
    successStatus: 204,
    successDescription: 'Sender verified successfully',
  })
  .input(
    v.object({
      senderId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      otp: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(100000), v.maxValue(999999)),
        v.description('6 digit OTP received on email'),
        v.metadata({ examples: [123456] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
