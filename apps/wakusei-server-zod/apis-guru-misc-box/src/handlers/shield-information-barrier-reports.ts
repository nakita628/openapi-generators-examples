import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      shield_information_barrier_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(
    z.object({
      entries: z
        .array(ShieldInformationBarrierReportSchema)
        .meta({ description: 'A list of shield barrier reports.' })
        .exactOptional(),
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
          examples: [1000],
        })
        .exactOptional(),
      next_marker: z
        .string()
        .meta({
          description: 'The marker for the start of the next page of results.',
          examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
        })
        .exactOptional(),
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
  .input(z.object({ shield_information_barrier_report_id: z.string() }))
  .output(ShieldInformationBarrierReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
