import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sendersRouter = t.router({
  getSenders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSenders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersDomains: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersDomains: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersDomainsDomainName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersDomainsDomainName: t.procedure
    .input(z.object({ domainName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersDomainsDomainNameAuthenticate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersIps: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersSenderId: t.procedure
    .input(
      z.object({
        senderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersSenderId: t.procedure
    .input(
      z.object({
        senderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersSenderIdIps: t.procedure
    .input(
      z.object({
        senderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersSenderIdValidate: t.procedure
    .input(
      z.object({
        senderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        otp: z
          .int()
          .min(100000)
          .max(999999)
          .meta({ description: '6 digit OTP received on email', examples: [123456] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
