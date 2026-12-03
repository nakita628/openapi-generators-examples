import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': type(WdrReportSchema).array() }))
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
  .output(type({ 'data?': WdrReportSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': WdrReportSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': WdrReportSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
