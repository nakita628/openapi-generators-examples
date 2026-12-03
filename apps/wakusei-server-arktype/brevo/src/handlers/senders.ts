import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ 'ip?': type('string'), 'domain?': type('string') }))
  .output(
    type({
      'senders?': type(
        type({
          active: type('boolean').describe('Status of sender (true=activated, false=deactivated)'),
          email: type('string.email').describe('From Email associated to the sender'),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Id of the sender'),
          ips: type(
            type({
              domain: type('string').describe('Domain of the IP'),
              ip: type('string').describe('Dedicated IP available in your account'),
              weight: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Weight of the IP for this sender'),
            }),
          )
            .array()
            .describe(
              'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
            ),
          name: type('string').describe('From Name associated to the sender'),
        }),
      )
        .array()
        .describe('List of the senders available in your account'),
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
    type({
      email: type('string.email').describe(
        'From email to use for the sender. A verification email will be\nsent to this address.',
      ),
      'ips?': type(
        type({
          domain: type('string').describe('Domain of the IP'),
          ip: type('string').describe('Dedicated IP available in your account'),
          'weight?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
            .describe(
              "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
            ),
        }),
      )
        .array()
        .describe(
          '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
        ),
      name: type('string').describe('From Name to use for the sender'),
    }),
  )
  .output(
    type({
      'dkimError?': type('boolean').describe(
        'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
      ),
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the Sender created'),
      'spfError?': type('boolean').describe(
        'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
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
    type({
      domains: type(
        type({
          id: type('string').describe('Unique identifier of the domain'),
          domain_name: type('string').describe('Domain name'),
          authenticated: type('boolean').describe(
            'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
          ),
          verified: type('boolean').describe(
            'Status of domain verification (true=verified, false=non\nverified)',
          ),
          'ip?': type('string | null').describe(
            'Dedicated IP associated with domain (null if none)',
          ),
          provider: type('string').describe('DNS provider for the domain'),
          creator: type({
            id: type('string').describe("Creator's user ID"),
            email: type('string').describe("Creator's email address"),
            creationDate: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Domain creation date'),
          }).describe('Information about who created the domain'),
        }),
      )
        .array()
        .describe('List of the domains available in your account'),
      count: type('number.integer').describe('Total number of domains'),
      current_page: type('number.integer').describe('Current page number'),
      total_pages: type('number.integer').describe('Total number of pages'),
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
    type({
      name: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('Domain name to be added'),
    }),
  )
  .output(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the Domain created'),
      domain_name: type('string').describe('Domain name'),
      'domain_provider?': type('string').describe('Detected domain provider'),
      message: type('string').describe('Success message with next steps'),
      'dns_records?': type({
        brevo_code: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('Brevo verification code record'),
        dkim_record: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('DKIM authentication record'),
        dmarc_record: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('DMARC policy record'),
      }).describe('DNS records required for domain authentication'),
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
  .input(type({ domainName: type('string') }))
  .output(
    type({
      domain: type('string').describe('Domain name'),
      verified: type('boolean').describe(
        'Status of domain verification (true=verified, false=non\nverified)',
      ),
      authenticated: type('boolean').describe(
        'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
      ),
      dns_records: type({
        brevo_code: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('Brevo verification code record'),
        dkim_record: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('DKIM authentication record'),
        dmarc_record: type({
          host_name: type('string').describe('DNS record hostname'),
          type: type('string').describe('DNS record type'),
          value: type('string').describe('DNS record value'),
          status: type('boolean').describe('Whether the record is properly configured'),
        }).describe('DMARC policy record'),
      }).describe('DNS records configuration and status'),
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
  .input(type({ domainName: type('string') }))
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
  .input(type({ domainName: type('string') }))
  .output(
    type({
      domain_name: type('string').describe('Domain name that was authenticated'),
      message: type('string').describe('Success message confirming authentication'),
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
    type({
      ips: type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the dedicated IP'),
          active: type('boolean').describe('Status of the IP (true=active, false=inactive)'),
          domain: type('string').describe('Domain associated to the IP'),
          ip: type('string').describe('Dedicated IP address'),
        }),
      )
        .array()
        .describe(
          'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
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
    type({
      senderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'email?': type('string.email').describe('From Email to update the sender'),
      'ips?': type(
        type({
          domain: type('string').describe('Domain of the IP'),
          ip: type('string').describe('Dedicated IP available in your account'),
          'weight?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
            .describe(
              "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
            ),
        }),
      )
        .array()
        .describe(
          '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
        ),
      'name?': type('string').describe('From Name to update the sender'),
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
    type({
      senderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      senderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      ips: type(
        type({
          domain: type('string').describe('Domain associated to the IP'),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the dedicated IP'),
          ip: type('string').describe('Dedicated IP address'),
          weight: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Weight of the IP for this sender'),
        }),
      )
        .array()
        .describe(
          'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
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
    type({
      senderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      otp: type('number.integer >= 100000 & number.integer <= 999999').describe(
        '6 digit OTP received on email',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
