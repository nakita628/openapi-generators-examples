import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const processesRouter = t.router({
  getProcesses: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(50n))
          .default(10n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Total number of processes available on your account',
            examples: [198],
          }),
        processes: z
          .array(
            z.object({
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Unique identifier of the process', examples: [217] }),
              name: z
                .enum([
                  'IMPORTUSER',
                  'SEARCH_EXPORT_USERS',
                  'TRANS-CALC',
                  'TRANS-GLOBAL-CALC',
                  'CAMPAIGN_PROCESSING',
                  'LIST_EXPORT',
                  'CONTACT_EXPORT',
                ])
                .meta({ description: 'Name/type of the process', examples: ['IMPORTUSER'] }),
              status: z
                .enum(['queued', 'processing', 'completed', 'failed', 'cancelled'])
                .meta({ description: 'Current status of the process', examples: ['completed'] }),
              info: z
                .object({
                  import: z
                    .object({
                      invalid_emails: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing invalid email addresses, or null if none',
                        })
                        .exactOptional(),
                      duplicate_contact_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate contact IDs, or null if none',
                        })
                        .exactOptional(),
                      duplicate_ext_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate external IDs, or null if none',
                        })
                        .exactOptional(),
                      duplicate_email_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate email IDs, or null if none',
                        })
                        .exactOptional(),
                      duplicate_phone_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate phone numbers, or null if none',
                        })
                        .exactOptional(),
                      duplicate_whatsapp_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                        })
                        .exactOptional(),
                      duplicate_landline_number_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'URL to CSV file containing duplicate landline numbers, or null if none',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Import process details with URLs to CSV reports' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                })
                .exactOptional(),
              export_url: z
                .url()
                .meta({
                  description:
                    'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                  examples: [
                    'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                  ],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of background processes on your account' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProcessesProcessId: t.procedure
    .input(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unique identifier of the process', examples: [217] }),
        name: z
          .enum([
            'IMPORTUSER',
            'SEARCH_EXPORT_USERS',
            'TRANS-CALC',
            'TRANS-GLOBAL-CALC',
            'CAMPAIGN_PROCESSING',
            'LIST_EXPORT',
            'CONTACT_EXPORT',
          ])
          .meta({ description: 'Name/type of the process', examples: ['IMPORTUSER'] }),
        status: z
          .enum(['queued', 'processing', 'completed', 'failed', 'cancelled'])
          .meta({ description: 'Current status of the process', examples: ['completed'] }),
        info: z
          .object({
            import: z
              .object({
                invalid_emails: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing invalid email addresses, or null if none',
                  })
                  .exactOptional(),
                duplicate_contact_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate contact IDs, or null if none',
                  })
                  .exactOptional(),
                duplicate_ext_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate external IDs, or null if none',
                  })
                  .exactOptional(),
                duplicate_email_id: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'URL to CSV file containing duplicate email IDs, or null if none',
                  })
                  .exactOptional(),
                duplicate_phone_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate phone numbers, or null if none',
                  })
                  .exactOptional(),
                duplicate_whatsapp_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                  })
                  .exactOptional(),
                duplicate_landline_number_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'URL to CSV file containing duplicate landline numbers, or null if none',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Import process details with URLs to CSV reports' })
              .exactOptional(),
          })
          .meta({
            description:
              'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
          })
          .exactOptional(),
        export_url: z
          .url()
          .meta({
            description:
              'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
            examples: [
              'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
            ],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
