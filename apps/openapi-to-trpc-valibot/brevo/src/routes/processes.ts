import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const processesRouter = t.router({
  getProcesses: t.procedure
    .input(
      v.object({
        limit: v.optional(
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
            v.maxValue(50n),
          ),
          10n,
        ),
        offset: v.optional(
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
          0n,
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(
      v.object({
        count: v.pipe(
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
          v.description('Total number of processes available on your account'),
          v.metadata({ examples: [198] }),
        ),
        processes: v.pipe(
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
                v.description('Unique identifier of the process'),
                v.metadata({ examples: [217] }),
              ),
              name: v.pipe(
                v.picklist([
                  'IMPORTUSER',
                  'SEARCH_EXPORT_USERS',
                  'TRANS-CALC',
                  'TRANS-GLOBAL-CALC',
                  'CAMPAIGN_PROCESSING',
                  'LIST_EXPORT',
                  'CONTACT_EXPORT',
                ]),
                v.description('Name/type of the process'),
                v.metadata({ examples: ['IMPORTUSER'] }),
              ),
              status: v.pipe(
                v.picklist(['queued', 'processing', 'completed', 'failed', 'cancelled']),
                v.description('Current status of the process'),
                v.metadata({ examples: ['completed'] }),
              ),
              info: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      import: v.pipe(
                        v.partial(
                          v.object({
                            invalid_emails: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'URL to CSV file containing invalid email addresses, or null if none',
                              ),
                            ),
                            duplicate_contact_id: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'URL to CSV file containing duplicate contact IDs, or null if none',
                              ),
                            ),
                            duplicate_ext_id: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'URL to CSV file containing duplicate external IDs, or null if none',
                              ),
                            ),
                            duplicate_email_id: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'URL to CSV file containing duplicate email IDs, or null if none',
                              ),
                            ),
                            duplicate_phone_id: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'URL to CSV file containing duplicate phone numbers, or null if none',
                              ),
                            ),
                            duplicate_whatsapp_id: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                              ),
                            ),
                            duplicate_landline_number_id: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'URL to CSV file containing duplicate landline numbers, or null if none',
                              ),
                            ),
                          }),
                        ),
                        v.description('Import process details with URLs to CSV reports'),
                      ),
                    }),
                  ),
                  v.description(
                    'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                  ),
                ),
              ),
              export_url: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                  ),
                  v.metadata({
                    examples: [
                      'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                    ],
                  }),
                ),
              ),
            }),
          ),
          v.description('List of background processes on your account'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProcessesProcessId: t.procedure
    .input(
      v.object({
        processId: v.pipe(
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
          v.description('Unique identifier of the process'),
          v.metadata({ examples: [217] }),
        ),
        name: v.pipe(
          v.picklist([
            'IMPORTUSER',
            'SEARCH_EXPORT_USERS',
            'TRANS-CALC',
            'TRANS-GLOBAL-CALC',
            'CAMPAIGN_PROCESSING',
            'LIST_EXPORT',
            'CONTACT_EXPORT',
          ]),
          v.description('Name/type of the process'),
          v.metadata({ examples: ['IMPORTUSER'] }),
        ),
        status: v.pipe(
          v.picklist(['queued', 'processing', 'completed', 'failed', 'cancelled']),
          v.description('Current status of the process'),
          v.metadata({ examples: ['completed'] }),
        ),
        info: v.optional(
          v.pipe(
            v.partial(
              v.object({
                import: v.pipe(
                  v.partial(
                    v.object({
                      invalid_emails: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'URL to CSV file containing invalid email addresses, or null if none',
                        ),
                      ),
                      duplicate_contact_id: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'URL to CSV file containing duplicate contact IDs, or null if none',
                        ),
                      ),
                      duplicate_ext_id: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'URL to CSV file containing duplicate external IDs, or null if none',
                        ),
                      ),
                      duplicate_email_id: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'URL to CSV file containing duplicate email IDs, or null if none',
                        ),
                      ),
                      duplicate_phone_id: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'URL to CSV file containing duplicate phone numbers, or null if none',
                        ),
                      ),
                      duplicate_whatsapp_id: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                        ),
                      ),
                      duplicate_landline_number_id: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'URL to CSV file containing duplicate landline numbers, or null if none',
                        ),
                      ),
                    }),
                  ),
                  v.description('Import process details with URLs to CSV reports'),
                ),
              }),
            ),
            v.description(
              'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
            ),
          ),
        ),
        export_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
            ),
            v.metadata({
              examples: [
                'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
              ],
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
