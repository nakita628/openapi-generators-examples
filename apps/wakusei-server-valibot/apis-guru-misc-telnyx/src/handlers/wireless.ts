import { os } from '@orpc/server'
import * as v from 'valibot'
import { WdrReportRequestSchema, WdrReportSchema } from '../components'

export const getWirelessDetailRecordsReports = os
  .route({
    method: 'GET',
    path: '/wireless/detail_records_reports',
    tags: ['Reporting'],
    summary: 'Get all Wireless Detail Records (WDRs) Reports',
    description: 'Returns the WDR Reports that match the given parameters.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(WdrReportSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessDetailRecordsReports = os
  .route({
    method: 'POST',
    path: '/wireless/detail_records_reports',
    tags: ['Reporting'],
    summary: 'Create a Wireless Detail Records (WDRs) Report',
    description:
      'Asynchronously create a report containing Wireless Detail Records (WDRs) for the SIM cards that consumed wireless data in the given time period.\n',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(WdrReportRequestSchema)
  .output(v.partial(v.object({ data: WdrReportSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessDetailRecordsReportsId = os
  .route({
    method: 'GET',
    path: '/wireless/detail_records_reports/{id}',
    tags: ['Reporting'],
    summary: 'Get a Wireless Detail Record (WDR) Report',
    description: 'Returns one specific WDR report',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: WdrReportSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessDetailRecordsReportsId = os
  .route({
    method: 'DELETE',
    path: '/wireless/detail_records_reports/{id}',
    tags: ['Reporting'],
    summary: 'Delete a Wireless Detail Record (WDR) Report',
    description: 'Deletes one specific WDR report',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: WdrReportSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
