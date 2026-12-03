import { os } from '@orpc/server'
import * as z from 'zod'
import { GetConsolidatedReportOutputSchema } from '../components'

export const getConsolidatedReportFormat = os
  .route({
    method: 'GET',
    path: '/consolidatedReport#Format',
    description:
      '<p>Get a consolidated report of your workloads.</p> <p>You can optionally choose to include workloads that have been shared with you.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Format: z.enum(['PDF', 'JSON']),
      IncludeSharedResources: z.stringbool().exactOptional(),
      NextToken: z
        .string()
        .meta({ description: 'The token to use to retrieve the next set of results.' })
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(15),
        )
        .exactOptional(),
    }),
  )
  .output(GetConsolidatedReportOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
