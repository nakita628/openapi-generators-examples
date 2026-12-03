import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ ip: z.string().exactOptional(), domain: z.string().exactOptional() }))
  .output(
    z.object({
      senders: z
        .array(
          z.object({
            active: z
              .boolean()
              .meta({
                description: 'Status of sender (true=activated, false=deactivated)',
                examples: [true],
              }),
            email: z
              .email()
              .meta({
                description: 'From Email associated to the sender',
                examples: ['support@example.com'],
              }),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the sender', examples: [1] }),
            ips: z
              .array(
                z.object({
                  domain: z
                    .string()
                    .meta({ description: 'Domain of the IP', examples: ['example.com'] }),
                  ip: z
                    .string()
                    .meta({
                      description: 'Dedicated IP available in your account',
                      examples: ['203.0.113.100'],
                    }),
                  weight: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Weight of the IP for this sender', examples: [50] }),
                }),
              )
              .meta({
                description:
                  'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
              }),
            name: z
              .string()
              .meta({
                description: 'From Name associated to the sender',
                examples: ['Support Team'],
              }),
          }),
        )
        .meta({ description: 'List of the senders available in your account' })
        .exactOptional(),
    }),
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
    z.object({
      email: z
        .email()
        .meta({
          description:
            'From email to use for the sender. A verification email will be\nsent to this address.',
          examples: ['support@example.com'],
        }),
      ips: z
        .array(
          z.object({
            domain: z.string().meta({ description: 'Domain of the IP', examples: ['example.com'] }),
            ip: z
              .string()
              .meta({
                description: 'Dedicated IP available in your account',
                examples: ['203.0.113.100'],
              }),
            weight: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(100n))
              .meta({
                description:
                  "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                examples: [50],
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'From Name to use for the sender', examples: ['Support Team'] }),
    }),
  )
  .output(
    z.object({
      dkimError: z
        .boolean()
        .meta({
          description:
            'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
          examples: [false],
        })
        .exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the Sender created', examples: [15] }),
      spfError: z
        .boolean()
        .meta({
          description:
            'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
          examples: [false],
        })
        .exactOptional(),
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
    z.object({
      domains: z
        .array(
          z.object({
            id: z
              .string()
              .meta({
                description: 'Unique identifier of the domain',
                examples: ['67e57b40130375f045064c45'],
              }),
            domain_name: z
              .string()
              .meta({ description: 'Domain name', examples: ['mycompany.com'] }),
            authenticated: z
              .boolean()
              .meta({
                description:
                  'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
                examples: [true],
              }),
            verified: z
              .boolean()
              .meta({
                description: 'Status of domain verification (true=verified, false=non\nverified)',
                examples: [true],
              }),
            ip: z
              .string()
              .nullable()
              .meta({
                description: 'Dedicated IP associated with domain (null if none)',
                examples: ['192.168.1.100'],
              })
              .exactOptional(),
            provider: z
              .string()
              .meta({ description: 'DNS provider for the domain', examples: ['Cloudflare'] }),
            creator: z
              .object({
                id: z
                  .string()
                  .meta({
                    description: "Creator's user ID",
                    examples: ['62e4fce597550d0b0177cb0c'],
                  }),
                email: z
                  .string()
                  .meta({
                    description: "Creator's email address",
                    examples: ['admin@mycompany.com'],
                  }),
                creationDate: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'Domain creation date',
                    examples: ['2025-03-27T16:22:24+00:00'],
                  }),
              })
              .meta({ description: 'Information about who created the domain' }),
          }),
        )
        .meta({ description: 'List of the domains available in your account' }),
      count: z.int().meta({ description: 'Total number of domains', examples: [23] }),
      current_page: z.int().meta({ description: 'Current page number', examples: [1] }),
      total_pages: z.int().meta({ description: 'Total number of pages', examples: [1] }),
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
    z.object({
      name: z
        .hostname()
        .meta({ description: 'Domain name to be added', examples: ['mycompany.com'] }),
    }),
  )
  .output(
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the Domain created', examples: [5] }),
      domain_name: z.string().meta({ description: 'Domain name', examples: ['mycompany.com'] }),
      domain_provider: z
        .string()
        .meta({ description: 'Detected domain provider', examples: ['Cloudflare'] })
        .exactOptional(),
      message: z
        .string()
        .meta({
          description: 'Success message with next steps',
          examples: ['Domain added successfully. To authenticate it, add following DNS records'],
        }),
      dns_records: z
        .object({
          brevo_code: z
            .object({
              host_name: z.string().meta({ description: 'DNS record hostname', examples: ['@'] }),
              type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
              value: z
                .string()
                .meta({ description: 'DNS record value', examples: ['brevo-code=abc123def456'] }),
              status: z
                .boolean()
                .meta({
                  description: 'Whether the record is properly configured',
                  examples: [false],
                }),
            })
            .meta({ description: 'Brevo verification code record' }),
          dkim_record: z
            .object({
              host_name: z
                .string()
                .meta({ description: 'DNS record hostname', examples: ['mail._domainkey'] }),
              type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
              value: z
                .string()
                .meta({
                  description: 'DNS record value',
                  examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
                }),
              status: z
                .boolean()
                .meta({
                  description: 'Whether the record is properly configured',
                  examples: [false],
                }),
            })
            .meta({ description: 'DKIM authentication record' }),
          dmarc_record: z
            .object({
              host_name: z
                .string()
                .meta({ description: 'DNS record hostname', examples: ['_dmarc'] }),
              type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
              value: z
                .string()
                .meta({
                  description: 'DNS record value',
                  examples: ['v=DMARC1; p=none; rua=mailto:dmarc@mycompany.com'],
                }),
              status: z
                .boolean()
                .meta({
                  description: 'Whether the record is properly configured',
                  examples: [false],
                }),
            })
            .meta({ description: 'DMARC policy record' }),
        })
        .meta({ description: 'DNS records required for domain authentication' })
        .exactOptional(),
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
  .input(z.object({ domainName: z.string() }))
  .output(
    z.object({
      domain: z.string().meta({ description: 'Domain name', examples: ['mycompany.com'] }),
      verified: z
        .boolean()
        .meta({
          description: 'Status of domain verification (true=verified, false=non\nverified)',
          examples: [true],
        }),
      authenticated: z
        .boolean()
        .meta({
          description:
            'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
          examples: [false],
        }),
      dns_records: z
        .object({
          brevo_code: z
            .object({
              host_name: z.string().meta({ description: 'DNS record hostname', examples: ['@'] }),
              type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
              value: z
                .string()
                .meta({ description: 'DNS record value', examples: ['brevo-code=abc123def456'] }),
              status: z
                .boolean()
                .meta({
                  description: 'Whether the record is properly configured',
                  examples: [true],
                }),
            })
            .meta({ description: 'Brevo verification code record' }),
          dkim_record: z
            .object({
              host_name: z
                .string()
                .meta({ description: 'DNS record hostname', examples: ['mail._domainkey'] }),
              type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
              value: z
                .string()
                .meta({
                  description: 'DNS record value',
                  examples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
                }),
              status: z
                .boolean()
                .meta({
                  description: 'Whether the record is properly configured',
                  examples: [true],
                }),
            })
            .meta({ description: 'DKIM authentication record' }),
          dmarc_record: z
            .object({
              host_name: z
                .string()
                .meta({ description: 'DNS record hostname', examples: ['_dmarc'] }),
              type: z.string().meta({ description: 'DNS record type', examples: ['TXT'] }),
              value: z
                .string()
                .meta({
                  description: 'DNS record value',
                  examples: ['v=DMARC1; p=quarantine; rua=mailto:dmarc@mycompany.com'],
                }),
              status: z
                .boolean()
                .meta({
                  description: 'Whether the record is properly configured',
                  examples: [true],
                }),
            })
            .meta({ description: 'DMARC policy record' }),
        })
        .meta({ description: 'DNS records configuration and status' }),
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
  .input(z.object({ domainName: z.string() }))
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
  .input(z.object({ domainName: z.string() }))
  .output(
    z.object({
      domain_name: z
        .string()
        .meta({ description: 'Domain name that was authenticated', examples: ['mycompany.com'] }),
      message: z
        .string()
        .meta({
          description: 'Success message confirming authentication',
          examples: ['Domain has been authenticated successfully.'],
        }),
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
    z.object({
      ips: z
        .array(
          z.object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the dedicated IP', examples: [1] }),
            active: z
              .boolean()
              .meta({
                description: 'Status of the IP (true=active, false=inactive)',
                examples: [true],
              }),
            domain: z
              .string()
              .meta({
                description: 'Domain associated to the IP',
                examples: ['mailing.enterprise.com'],
              }),
            ip: z
              .string()
              .meta({ description: 'Dedicated IP address', examples: ['192.168.1.100'] }),
          }),
        )
        .meta({
          description:
            'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
        }),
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
    z.object({
      senderId: z.coerce.bigint().pipe(z.int64()),
      email: z
        .email()
        .meta({
          description: 'From Email to update the sender',
          examples: ['newsupport@mycompany.com'],
        })
        .exactOptional(),
      ips: z
        .array(
          z.object({
            domain: z
              .string()
              .meta({ description: 'Domain of the IP', examples: ['mycompany.com'] }),
            ip: z
              .string()
              .meta({
                description: 'Dedicated IP available in your account',
                examples: ['192.168.1.100'],
              }),
            weight: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(100n))
              .meta({
                description:
                  "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                examples: [50],
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'From Name to update the sender', examples: ['Support Team'] })
        .exactOptional(),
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
  .input(z.object({ senderId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ senderId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ips: z
        .array(
          z.object({
            domain: z
              .string()
              .meta({
                description: 'Domain associated to the IP',
                examples: ['mailing.enterprise.com'],
              }),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID of the dedicated IP', examples: [3] }),
            ip: z
              .string()
              .meta({ description: 'Dedicated IP address', examples: ['192.168.1.100'] }),
            weight: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Weight of the IP for this sender', examples: [75] }),
          }),
        )
        .meta({
          description:
            'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
        }),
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
    z.object({
      senderId: z.coerce.bigint().pipe(z.int64()),
      otp: z
        .int()
        .min(100000)
        .max(999999)
        .meta({ description: '6 digit OTP received on email', examples: [123456] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
