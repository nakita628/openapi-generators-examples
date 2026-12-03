import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sendersRouter = t.router({
  getSenders: t.procedure
    .input(v.partial(v.object({ ip: v.string(), domain: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSenders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersDomains: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersDomains: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersDomainsDomainName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersDomainsDomainName: t.procedure
    .input(v.object({ domainName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersDomainsDomainNameAuthenticate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersIps: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersSenderId: t.procedure
    .input(
      v.object({
        senderId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersSenderId: t.procedure
    .input(
      v.object({
        senderId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersSenderIdIps: t.procedure
    .input(
      v.object({
        senderId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersSenderIdValidate: t.procedure
    .input(
      v.object({
        senderId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
