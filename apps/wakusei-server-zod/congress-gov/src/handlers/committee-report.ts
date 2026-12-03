import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommitteeReports2Schema,
  CommitteeReportsNumberSchema,
  CommitteeReportsTextSchema,
} from '../components'

export const getCommitteeReport = os
  .route({
    method: 'GET',
    path: '/committee-report',
    tags: ['committee-report'],
    summary: 'Returns the list of committee reports.',
    description: 'Returns the list of committee reports.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      conference: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CommitteeReports2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeReportCongress = os
  .route({
    method: 'GET',
    path: '/committee-report/{congress}',
    tags: ['committee-report'],
    summary: 'Returns the list of committee reports filtered by specified congress.',
    description: 'Returns the list of committee reports filtered by specified congress.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      conference: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CommitteeReports2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeReportCongressReportType = os
  .route({
    method: 'GET',
    path: '/committee-report/{congress}/{reportType}',
    tags: ['committee-report'],
    summary:
      'Returns the list of committee reports filtered by specified congress and report type.',
    description:
      'Returns the list of committee reports filtered by specified congress and report type.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      reportType: z.enum(['hrpt', 'srpt', 'erpt']),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      conference: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CommitteeReports2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeReportCongressReportTypeReportNumber = os
  .route({
    method: 'GET',
    path: '/committee-report/{congress}/{reportType}/{reportNumber}',
    tags: ['committee-report'],
    summary: 'Returns detailed information for a specified committee report.',
    description: 'Returns detailed information for a specified committee report.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      reportType: z.enum(['hrpt', 'srpt', 'erpt']),
      reportNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(CommitteeReportsNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeReportCongressReportTypeReportNumberText = os
  .route({
    method: 'GET',
    path: '/committee-report/{congress}/{reportType}/{reportNumber}/text',
    tags: ['committee-report'],
    summary: 'Returns the list of texts for a specified committee report.',
    description: 'Returns the list of texts for a specified committee report.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      reportType: z.enum(['hrpt', 'srpt', 'erpt']),
      reportNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(CommitteeReportsTextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
