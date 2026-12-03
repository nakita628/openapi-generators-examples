import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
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
  .input(z.object({ id: z.any() }))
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
  .input(z.object({ id: z.any() }))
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
    z.object({
      start_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
      aggregation_type: z
        .enum(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP'])
        .meta({ examples: ['no_aggregation'] }),
      product_breakdown: z
        .enum(['NO_BREAKDOWN', 'DID_VS_TOLL_FREE', 'COUNTRY', 'DID_VS_TOLL_FREE_PER_COUNTRY'])
        .meta({ examples: ['no_breakdown'] }),
      connections: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ examples: [1234567890123] }),
          ),
        )
        .meta({ examples: [1234567890123] })
        .exactOptional(),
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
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
    z.object({
      start_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
      aggregation_type: z
        .enum(['NO_AGGREGATION', 'PROFILE', 'TAGS'])
        .meta({ examples: ['profile'] }),
      profiles: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: ['My profile'] })),
        )
        .meta({ examples: ['My profile'] })
        .exactOptional(),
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
  .input(z.object({ id: z.any() }))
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
  .input(z.object({ id: z.any() }))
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
    z.object({
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      id: z
        .string()
        .meta({ description: 'Message uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
        .exactOptional(),
      direction: z
        .enum(['INBOUND', 'OUTBOUND'])
        .meta({ description: 'Direction (inbound or outbound)', examples: ['INBOUND'] })
        .exactOptional(),
      profile: z
        .string()
        .meta({ description: 'Name of the profile', examples: ['My profile'] })
        .exactOptional(),
      cld: z
        .string()
        .meta({ description: 'Destination number', examples: ['+15551237654'] })
        .exactOptional(),
      cli: z
        .string()
        .meta({ description: 'Origination number', examples: ['+15551237654'] })
        .exactOptional(),
      status: z
        .enum([
          'GW_TIMEOUT',
          'DELIVERED',
          'DLR_UNCONFIRMED',
          'DLR_TIMEOUT',
          'RECEIVED',
          'GW_REJECT',
          'FAILED',
        ])
        .meta({ description: 'Message status', examples: ['DELIVERED'] })
        .exactOptional(),
      message_type: z
        .enum(['SMS', 'MMS'])
        .meta({ description: 'Type of message', examples: ['SMS'] })
        .exactOptional(),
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
    z.object({
      start_date: z
        .string()
        .meta({ examples: ['2021-05-01T00:00:00Z'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ examples: ['2021-06-01T00:00:00Z'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'WDR uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
        .exactOptional(),
      mcc: z
        .string()
        .meta({ description: 'Mobile country code', examples: ['204'] })
        .exactOptional(),
      mnc: z
        .string()
        .meta({ description: 'Mobile network code', examples: ['01'] })
        .exactOptional(),
      imsi: z
        .string()
        .meta({ description: 'International mobile subscriber identity', examples: ['123456'] })
        .exactOptional(),
      sim_group_name: z
        .string()
        .meta({ description: 'Sim group name', examples: ['sim name'] })
        .exactOptional(),
      sim_group_id: z
        .string()
        .meta({
          description: 'Sim group unique identifier',
          examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'],
        })
        .exactOptional(),
      sim_card_id: z
        .string()
        .meta({
          description: 'Sim card unique identifier',
          examples: ['877f80a6-e5b2-4687-9a04-88076265720f'],
        })
        .exactOptional(),
      phone_number: z
        .string()
        .meta({ description: 'Phone number', examples: ['+12345678910'] })
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            "Field used to order the data. If no field is specified, default value is 'created_at'",
          examples: ['created_at'],
        })
        .exactOptional(),
    }),
  )
  .output(ExternalWdrGetDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
