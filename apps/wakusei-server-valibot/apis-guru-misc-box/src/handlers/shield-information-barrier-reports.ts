import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      shield_information_barrier_id: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(ShieldInformationBarrierReportSchema),
          v.description('A list of shield barrier reports.'),
        ),
        limit: v.pipe(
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
          v.description(
            'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
          ),
          v.metadata({ examples: [1000] }),
        ),
        next_marker: v.pipe(
          v.string(),
          v.description('The marker for the start of the next page of results.'),
          v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
        ),
      }),
    ),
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
  .input(v.object({ shield_information_barrier_report_id: v.string() }))
  .output(ShieldInformationBarrierReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
