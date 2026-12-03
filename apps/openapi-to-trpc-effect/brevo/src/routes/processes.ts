import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const processesRouter = t.router({
  getProcesses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(50n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10n))),
          offset: Schema.Union([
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Union([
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
              description: 'Total number of processes available on your account',
              jsonSchemaExamples: [198],
            }),
          processes: Schema.Array(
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
                .annotate({
                  description: 'Unique identifier of the process',
                  jsonSchemaExamples: [217],
                }),
              name: Schema.Literals([
                'IMPORTUSER',
                'SEARCH_EXPORT_USERS',
                'TRANS-CALC',
                'TRANS-GLOBAL-CALC',
                'CAMPAIGN_PROCESSING',
                'LIST_EXPORT',
                'CONTACT_EXPORT',
              ]).annotate({
                description: 'Name/type of the process',
                jsonSchemaExamples: ['IMPORTUSER'],
              }),
              status: Schema.Literals([
                'queued',
                'processing',
                'completed',
                'failed',
                'cancelled',
              ]).annotate({
                description: 'Current status of the process',
                jsonSchemaExamples: ['completed'],
              }),
              info: Schema.optionalKey(
                Schema.Struct({
                  import: Schema.optionalKey(
                    Schema.Struct({
                      invalid_emails: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'URL to CSV file containing invalid email addresses, or null if none',
                        }),
                      ),
                      duplicate_contact_id: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'URL to CSV file containing duplicate contact IDs, or null if none',
                        }),
                      ),
                      duplicate_ext_id: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'URL to CSV file containing duplicate external IDs, or null if none',
                        }),
                      ),
                      duplicate_email_id: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'URL to CSV file containing duplicate email IDs, or null if none',
                        }),
                      ),
                      duplicate_phone_id: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'URL to CSV file containing duplicate phone numbers, or null if none',
                        }),
                      ),
                      duplicate_whatsapp_id: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                        }),
                      ),
                      duplicate_landline_number_id: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'URL to CSV file containing duplicate landline numbers, or null if none',
                        }),
                      ),
                    }).annotate({ description: 'Import process details with URLs to CSV reports' }),
                  ),
                }).annotate({
                  description:
                    'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                }),
              ),
              export_url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                  jsonSchemaExamples: [
                    'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                  ],
                }),
              ),
            }),
          ).annotate({ description: 'List of background processes on your account' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProcessesProcessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processId: Schema.Union([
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
            .annotate({
              description: 'Unique identifier of the process',
              jsonSchemaExamples: [217],
            }),
          name: Schema.Literals([
            'IMPORTUSER',
            'SEARCH_EXPORT_USERS',
            'TRANS-CALC',
            'TRANS-GLOBAL-CALC',
            'CAMPAIGN_PROCESSING',
            'LIST_EXPORT',
            'CONTACT_EXPORT',
          ]).annotate({
            description: 'Name/type of the process',
            jsonSchemaExamples: ['IMPORTUSER'],
          }),
          status: Schema.Literals([
            'queued',
            'processing',
            'completed',
            'failed',
            'cancelled',
          ]).annotate({
            description: 'Current status of the process',
            jsonSchemaExamples: ['completed'],
          }),
          info: Schema.optionalKey(
            Schema.Struct({
              import: Schema.optionalKey(
                Schema.Struct({
                  invalid_emails: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'URL to CSV file containing invalid email addresses, or null if none',
                    }),
                  ),
                  duplicate_contact_id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'URL to CSV file containing duplicate contact IDs, or null if none',
                    }),
                  ),
                  duplicate_ext_id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'URL to CSV file containing duplicate external IDs, or null if none',
                    }),
                  ),
                  duplicate_email_id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'URL to CSV file containing duplicate email IDs, or null if none',
                    }),
                  ),
                  duplicate_phone_id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'URL to CSV file containing duplicate phone numbers, or null if none',
                    }),
                  ),
                  duplicate_whatsapp_id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                    }),
                  ),
                  duplicate_landline_number_id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'URL to CSV file containing duplicate landline numbers, or null if none',
                    }),
                  ),
                }).annotate({ description: 'Import process details with URLs to CSV reports' }),
              ),
            }).annotate({
              description:
                'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
            }),
          ),
          export_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
              jsonSchemaExamples: [
                'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
              ],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
