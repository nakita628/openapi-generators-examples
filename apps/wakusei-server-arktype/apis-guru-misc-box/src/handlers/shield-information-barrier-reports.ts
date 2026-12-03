import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
} from '../components'

export const getShieldInformationBarrierReports = os
  .route({
    method: 'GET',
    path: '/shield_information_barrier_reports',
    tags: ['Shield information barrier reports'],
    summary: 'List shield information barrier reports',
    description: 'Lists shield information barrier reports with specific IDs.',
    successDescription: 'Returns a paginated list of shield information barrier report objects.',
  })
  .input(
    type({
      shield_information_barrier_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(
    type({
      'entries?': type(ShieldInformationBarrierReportSchema)
        .array()
        .describe('A list of shield barrier reports.'),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShieldInformationBarrierReports = os
  .route({
    method: 'POST',
    path: '/shield_information_barrier_reports',
    tags: ['Shield information barrier reports'],
    summary: 'Create shield information barrier report',
    description: 'Creates a shield information barrier report for a given barrier.',
    successStatus: 201,
    successDescription: 'Returns the shield information barrier report information object.',
  })
  .input(ShieldInformationBarrierReferenceSchema)
  .output(ShieldInformationBarrierReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShieldInformationBarrierReportsShieldInformationBarrierReportId = os
  .route({
    method: 'GET',
    path: '/shield_information_barrier_reports/{shield_information_barrier_report_id}',
    tags: ['Shield information barrier reports'],
    summary: 'Get shield information barrier report by ID',
    description: 'Retrieves a shield information barrier report by its ID.',
    successDescription: 'Returns the  shield information barrier report object.',
  })
  .input(type({ shield_information_barrier_report_id: type('string') }))
  .output(ShieldInformationBarrierReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
