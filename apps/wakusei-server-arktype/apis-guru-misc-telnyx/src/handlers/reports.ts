import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CdrGetSyncUsageReportResponseSchema,
  ExternalWdrGetDetailResponseSchema,
  MdrDeleteDetailReportResponseSchema,
  MdrDeleteUsageReportsResponseSchema,
  MdrGetDetailReportByIdResponseSchema,
  MdrGetDetailReportResponseSchema,
  MdrGetDetailResponseSchema,
  MdrGetSyncUsageReportResponseSchema,
  MdrGetUsageReportsByIdResponseSchema,
  MdrGetUsageReportsResponseSchema,
  MdrPostDetailReportRequestSchema,
  MdrPostDetailReportResponseSchema,
  MdrPostUsageReportsResponseSchema,
} from '../components'

export const getReportsBatchMdrReports = os
  .route({
    method: 'GET',
    path: '/reports/batch_mdr_reports',
    tags: ['MDR Detail Reports'],
    description:
      'Fetch all previous requests for messaging detail reports. Messaging detail reports are reports for pulling all messaging records. ',
    successDescription: 'Successful',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(MdrGetDetailReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsBatchMdrReports = os
  .route({
    method: 'POST',
    path: '/reports/batch_mdr_reports',
    tags: ['MDR Detail Reports'],
    description:
      'Submit a request for new messaging detail report. Messaging detail report pulls all raw messaging data according to defined filters.',
    successDescription: 'Successful',
  })
  .input(MdrPostDetailReportRequestSchema)
  .output(MdrPostDetailReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsBatchMdrReportsId = os
  .route({
    method: 'GET',
    path: '/reports/batch_mdr_reports/{id}',
    tags: ['MDR Detail Reports'],
    description: 'Fetch single messaging detail report by id.',
    successDescription: 'Successful',
  })
  .input(type({ id: type('unknown') }))
  .output(MdrGetDetailReportByIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsBatchMdrReportsId = os
  .route({
    method: 'DELETE',
    path: '/reports/batch_mdr_reports/{id}',
    tags: ['MDR Detail Reports'],
    description: 'Delete generated messaging detail report by id',
    successDescription: 'Successful',
  })
  .input(type({ id: type('unknown') }))
  .output(MdrDeleteDetailReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsCdrUsageReportsSync = os
  .route({
    method: 'GET',
    path: '/reports/cdr_usage_reports/sync',
    tags: ['CDR Usage Reports'],
    description:
      'Generate and fetch voice usage report synchronously. This endpoint will both generate and fetch the voice report over a specified time period. No polling is necessary but the response may take up to a couple of minutes. ',
    successDescription: 'Successful',
  })
  .input(
    type({
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      aggregation_type: type("'NO_AGGREGATION' | 'CONNECTION' | 'TAG' | 'BILLING_GROUP'"),
      product_breakdown: type(
        "'NO_BREAKDOWN' | 'DID_VS_TOLL_FREE' | 'COUNTRY' | 'DID_VS_TOLL_FREE_PER_COUNTRY'",
      ),
      'connections?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).array(),
      ),
    }),
  )
  .output(CdrGetSyncUsageReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMdrUsageReports = os
  .route({
    method: 'GET',
    path: '/reports/mdr_usage_reports',
    tags: ['MDR Usage Reports'],
    description:
      'Fetch all messaging usage reports. Usage reports are aggregated messaging data for specified time period and breakdown',
    successDescription: 'Successful',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(MdrGetUsageReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsMdrUsageReports = os
  .route({
    method: 'POST',
    path: '/reports/mdr_usage_reports',
    tags: ['MDR Usage Reports'],
    description:
      'Submit request for new new messaging usage report. This endpoint will pull and aggregate messaging data in specified time period. ',
    successDescription: 'Successful',
  })
  .output(MdrPostUsageReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMdrUsageReportsSync = os
  .route({
    method: 'GET',
    path: '/reports/mdr_usage_reports/sync',
    tags: ['MDR Usage Reports'],
    description:
      'Generate and fetch messaging usage report synchronously. This endpoint will both generate and fetch the messaging report over a specified time period. No polling is necessary but the response may take up to a couple of minutes. ',
    successDescription: 'Successful',
  })
  .input(
    type({
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      aggregation_type: type("'NO_AGGREGATION' | 'PROFILE' | 'TAGS'"),
      'profiles?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(MdrGetSyncUsageReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMdrUsageReportsId = os
  .route({
    method: 'GET',
    path: '/reports/mdr_usage_reports/{id}',
    tags: ['MDR Usage Reports'],
    description: 'Fetch a single messaging usage report by id',
    successDescription: 'Successful',
  })
  .input(type({ id: type('unknown') }))
  .output(MdrGetUsageReportsByIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsMdrUsageReportsId = os
  .route({
    method: 'DELETE',
    path: '/reports/mdr_usage_reports/{id}',
    tags: ['MDR Usage Reports'],
    description: 'Delete messaging usage report by id',
    successDescription: 'Successful',
  })
  .input(type({ id: type('unknown') }))
  .output(MdrDeleteUsageReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsMdrs = os
  .route({
    method: 'GET',
    path: '/reports/mdrs',
    tags: ['MDR Detail Reports'],
    description: 'Fetch all Mdr records ',
    successDescription: 'Successful',
  })
  .input(
    type({
      'start_date?': type('string'),
      'end_date?': type('string'),
      'id?': type('string').describe('Message uuid'),
      'direction?': type("'INBOUND' | 'OUTBOUND'").describe('Direction (inbound or outbound)'),
      'profile?': type('string').describe('Name of the profile'),
      'cld?': type('string').describe('Destination number'),
      'cli?': type('string').describe('Origination number'),
      'status?': type(
        "'GW_TIMEOUT' | 'DELIVERED' | 'DLR_UNCONFIRMED' | 'DLR_TIMEOUT' | 'RECEIVED' | 'GW_REJECT' | 'FAILED'",
      ).describe('Message status'),
      'message_type?': type("'SMS' | 'MMS'").describe('Type of message'),
    }),
  )
  .output(MdrGetDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsWdrs = os
  .route({
    method: 'GET',
    path: '/reports/wdrs',
    tags: ['WDR Detail Reports'],
    description: 'Fetch all Wdr records ',
    successDescription: 'Successful',
  })
  .input(
    type({
      'start_date?': type('string'),
      'end_date?': type('string'),
      'id?': type('string').describe('WDR uuid'),
      'mcc?': type('string').describe('Mobile country code'),
      'mnc?': type('string').describe('Mobile network code'),
      'imsi?': type('string').describe('International mobile subscriber identity'),
      'sim_group_name?': type('string').describe('Sim group name'),
      'sim_group_id?': type('string').describe('Sim group unique identifier'),
      'sim_card_id?': type('string').describe('Sim card unique identifier'),
      'phone_number?': type('string').describe('Phone number'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          "Field used to order the data. If no field is specified, default value is 'created_at'",
        ),
    }),
  )
  .output(ExternalWdrGetDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
