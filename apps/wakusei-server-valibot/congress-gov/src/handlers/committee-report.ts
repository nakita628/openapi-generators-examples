import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      conference: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      conference: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      reportType: v.picklist(['hrpt', 'srpt', 'erpt']),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      conference: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      reportType: v.picklist(['hrpt', 'srpt', 'erpt']),
      reportNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      reportType: v.picklist(['hrpt', 'srpt', 'erpt']),
      reportNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CommitteeReportsTextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
