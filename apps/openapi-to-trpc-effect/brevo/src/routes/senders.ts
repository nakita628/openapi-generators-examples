import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const sendersRouter = t.router({
  getSenders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                active: Schema.Boolean.annotate({
                  description: 'Status of sender (true=activated, false=deactivated)',
                  jsonSchemaExamples: [true],
                }),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'From Email associated to the sender',
                  jsonSchemaExamples: ['support@example.com'],
                }),
                id: Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Id of the sender', jsonSchemaExamples: [1] }),
                ips: Schema.Array(
                  Schema.Struct({
                    domain: Schema.String.annotate({
                      description: 'Domain of the IP',
                      jsonSchemaExamples: ['example.com'],
                    }),
                    ip: Schema.String.annotate({
                      description: 'Dedicated IP available in your account',
                      jsonSchemaExamples: ['203.0.113.100'],
                    }),
                    weight: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description: 'Weight of the IP for this sender',
                        jsonSchemaExamples: [50],
                      }),
                  }),
                ).annotate({
                  description:
                    'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
                }),
                name: Schema.String.annotate({
                  description: 'From Name associated to the sender',
                  jsonSchemaExamples: ['Support Team'],
                }),
              }),
            ).annotate({ description: 'List of the senders available in your account' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSenders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description:
              'From email to use for the sender. A verification email will be\nsent to this address.',
            jsonSchemaExamples: ['support@example.com'],
          }),
          ips: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                domain: Schema.String.annotate({
                  description: 'Domain of the IP',
                  jsonSchemaExamples: ['example.com'],
                }),
                ip: Schema.String.annotate({
                  description: 'Dedicated IP available in your account',
                  jsonSchemaExamples: ['203.0.113.100'],
                }),
                weight: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                      Schema.isLessThanOrEqualToBigInt(100n),
                    )
                    .annotate({
                      description:
                        "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                      jsonSchemaExamples: [50],
                    }),
                ),
              }),
            ).annotate({
              description:
                '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
            }),
          ),
          name: Schema.String.annotate({
            description: 'From Name to use for the sender',
            jsonSchemaExamples: ['Support Team'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dkimError: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
              jsonSchemaExamples: [false],
            }),
          ),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'ID of the Sender created', jsonSchemaExamples: [15] }),
          spfError: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersDomains: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domains: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({
                description: 'Unique identifier of the domain',
                jsonSchemaExamples: ['67e57b40130375f045064c45'],
              }),
              domain_name: Schema.String.annotate({
                description: 'Domain name',
                jsonSchemaExamples: ['mycompany.com'],
              }),
              authenticated: Schema.Boolean.annotate({
                description:
                  'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
                jsonSchemaExamples: [true],
              }),
              verified: Schema.Boolean.annotate({
                description: 'Status of domain verification (true=verified, false=non\nverified)',
                jsonSchemaExamples: [true],
              }),
              ip: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Dedicated IP associated with domain (null if none)',
                  jsonSchemaExamples: ['192.168.1.100'],
                }),
              ),
              provider: Schema.String.annotate({
                description: 'DNS provider for the domain',
                jsonSchemaExamples: ['Cloudflare'],
              }),
              creator: Schema.Struct({
                id: Schema.String.annotate({
                  description: "Creator's user ID",
                  jsonSchemaExamples: ['62e4fce597550d0b0177cb0c'],
                }),
                email: Schema.String.annotate({
                  description: "Creator's email address",
                  jsonSchemaExamples: ['admin@mycompany.com'],
                }),
                creationDate: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'Domain creation date',
                  jsonSchemaExamples: ['2025-03-27T16:22:24+00:00'],
                }),
              }).annotate({ description: 'Information about who created the domain' }),
            }),
          ).annotate({ description: 'List of the domains available in your account' }),
          count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of domains',
            jsonSchemaExamples: [23],
          }),
          current_page: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Current page number',
            jsonSchemaExamples: [1],
          }),
          total_pages: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of pages',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).annotate({
            description: 'Domain name to be added',
            jsonSchemaExamples: ['mycompany.com'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'ID of the Domain created', jsonSchemaExamples: [5] }),
          domain_name: Schema.String.annotate({
            description: 'Domain name',
            jsonSchemaExamples: ['mycompany.com'],
          }),
          domain_provider: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Detected domain provider',
              jsonSchemaExamples: ['Cloudflare'],
            }),
          ),
          message: Schema.String.annotate({
            description: 'Success message with next steps',
            jsonSchemaExamples: [
              'Domain added successfully. To authenticate it, add following DNS records',
            ],
          }),
          dns_records: Schema.optionalKey(
            Schema.Struct({
              brevo_code: Schema.Struct({
                host_name: Schema.String.annotate({
                  description: 'DNS record hostname',
                  jsonSchemaExamples: ['@'],
                }),
                type: Schema.String.annotate({
                  description: 'DNS record type',
                  jsonSchemaExamples: ['TXT'],
                }),
                value: Schema.String.annotate({
                  description: 'DNS record value',
                  jsonSchemaExamples: ['brevo-code=abc123def456'],
                }),
                status: Schema.Boolean.annotate({
                  description: 'Whether the record is properly configured',
                  jsonSchemaExamples: [false],
                }),
              }).annotate({ description: 'Brevo verification code record' }),
              dkim_record: Schema.Struct({
                host_name: Schema.String.annotate({
                  description: 'DNS record hostname',
                  jsonSchemaExamples: ['mail._domainkey'],
                }),
                type: Schema.String.annotate({
                  description: 'DNS record type',
                  jsonSchemaExamples: ['TXT'],
                }),
                value: Schema.String.annotate({
                  description: 'DNS record value',
                  jsonSchemaExamples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
                }),
                status: Schema.Boolean.annotate({
                  description: 'Whether the record is properly configured',
                  jsonSchemaExamples: [false],
                }),
              }).annotate({ description: 'DKIM authentication record' }),
              dmarc_record: Schema.Struct({
                host_name: Schema.String.annotate({
                  description: 'DNS record hostname',
                  jsonSchemaExamples: ['_dmarc'],
                }),
                type: Schema.String.annotate({
                  description: 'DNS record type',
                  jsonSchemaExamples: ['TXT'],
                }),
                value: Schema.String.annotate({
                  description: 'DNS record value',
                  jsonSchemaExamples: ['v=DMARC1; p=none; rua=mailto:dmarc@mycompany.com'],
                }),
                status: Schema.Boolean.annotate({
                  description: 'Whether the record is properly configured',
                  jsonSchemaExamples: [false],
                }),
              }).annotate({ description: 'DMARC policy record' }),
            }).annotate({ description: 'DNS records required for domain authentication' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersDomainsDomainName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description: 'Domain name',
            jsonSchemaExamples: ['mycompany.com'],
          }),
          verified: Schema.Boolean.annotate({
            description: 'Status of domain verification (true=verified, false=non\nverified)',
            jsonSchemaExamples: [true],
          }),
          authenticated: Schema.Boolean.annotate({
            description:
              'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
            jsonSchemaExamples: [false],
          }),
          dns_records: Schema.Struct({
            brevo_code: Schema.Struct({
              host_name: Schema.String.annotate({
                description: 'DNS record hostname',
                jsonSchemaExamples: ['@'],
              }),
              type: Schema.String.annotate({
                description: 'DNS record type',
                jsonSchemaExamples: ['TXT'],
              }),
              value: Schema.String.annotate({
                description: 'DNS record value',
                jsonSchemaExamples: ['brevo-code=abc123def456'],
              }),
              status: Schema.Boolean.annotate({
                description: 'Whether the record is properly configured',
                jsonSchemaExamples: [true],
              }),
            }).annotate({ description: 'Brevo verification code record' }),
            dkim_record: Schema.Struct({
              host_name: Schema.String.annotate({
                description: 'DNS record hostname',
                jsonSchemaExamples: ['mail._domainkey'],
              }),
              type: Schema.String.annotate({
                description: 'DNS record type',
                jsonSchemaExamples: ['TXT'],
              }),
              value: Schema.String.annotate({
                description: 'DNS record value',
                jsonSchemaExamples: ['v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...'],
              }),
              status: Schema.Boolean.annotate({
                description: 'Whether the record is properly configured',
                jsonSchemaExamples: [true],
              }),
            }).annotate({ description: 'DKIM authentication record' }),
            dmarc_record: Schema.Struct({
              host_name: Schema.String.annotate({
                description: 'DNS record hostname',
                jsonSchemaExamples: ['_dmarc'],
              }),
              type: Schema.String.annotate({
                description: 'DNS record type',
                jsonSchemaExamples: ['TXT'],
              }),
              value: Schema.String.annotate({
                description: 'DNS record value',
                jsonSchemaExamples: ['v=DMARC1; p=quarantine; rua=mailto:dmarc@mycompany.com'],
              }),
              status: Schema.Boolean.annotate({
                description: 'Whether the record is properly configured',
                jsonSchemaExamples: [true],
              }),
            }).annotate({ description: 'DMARC policy record' }),
          }).annotate({ description: 'DNS records configuration and status' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersDomainsDomainName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersDomainsDomainNameAuthenticate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({
            description: 'Domain name that was authenticated',
            jsonSchemaExamples: ['mycompany.com'],
          }),
          message: Schema.String.annotate({
            description: 'Success message confirming authentication',
            jsonSchemaExamples: ['Domain has been authenticated successfully.'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersIps: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ips: Schema.Array(
            Schema.Struct({
              id: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'ID of the dedicated IP', jsonSchemaExamples: [1] }),
              active: Schema.Boolean.annotate({
                description: 'Status of the IP (true=active, false=inactive)',
                jsonSchemaExamples: [true],
              }),
              domain: Schema.String.annotate({
                description: 'Domain associated to the IP',
                jsonSchemaExamples: ['mailing.enterprise.com'],
              }),
              ip: Schema.String.annotate({
                description: 'Dedicated IP address',
                jsonSchemaExamples: ['192.168.1.100'],
              }),
            }),
          ).annotate({
            description:
              'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersSenderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senderId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'From Email to update the sender',
              jsonSchemaExamples: ['newsupport@mycompany.com'],
            }),
          ),
          ips: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                domain: Schema.String.annotate({
                  description: 'Domain of the IP',
                  jsonSchemaExamples: ['mycompany.com'],
                }),
                ip: Schema.String.annotate({
                  description: 'Dedicated IP available in your account',
                  jsonSchemaExamples: ['192.168.1.100'],
                }),
                weight: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                      Schema.isLessThanOrEqualToBigInt(100n),
                    )
                    .annotate({
                      description:
                        "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
                      jsonSchemaExamples: [50],
                    }),
                ),
              }),
            ).annotate({
              description:
                '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'From Name to update the sender',
              jsonSchemaExamples: ['Support Team'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersSenderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senderId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersSenderIdIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senderId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ips: Schema.Array(
            Schema.Struct({
              domain: Schema.String.annotate({
                description: 'Domain associated to the IP',
                jsonSchemaExamples: ['mailing.enterprise.com'],
              }),
              id: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'ID of the dedicated IP', jsonSchemaExamples: [3] }),
              ip: Schema.String.annotate({
                description: 'Dedicated IP address',
                jsonSchemaExamples: ['192.168.1.100'],
              }),
              weight: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'Weight of the IP for this sender',
                  jsonSchemaExamples: [75],
                }),
            }),
          ).annotate({
            description:
              'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersSenderIdValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senderId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          otp: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(100000),
            Schema.isLessThanOrEqualTo(999999),
          ).annotate({
            description: '6 digit OTP received on email',
            jsonSchemaExamples: [123456],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
