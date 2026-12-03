import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(WdrReportSchema).exactOptional() }))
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
  .output(z.object({ data: WdrReportSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: WdrReportSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: WdrReportSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
