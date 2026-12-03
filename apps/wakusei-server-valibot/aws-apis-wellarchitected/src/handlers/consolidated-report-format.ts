import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Format: v.picklist(['PDF', 'JSON']),
      IncludeSharedResources: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NextToken: v.optional(
        v.pipe(v.string(), v.description('The token to use to retrieve the next set of results.')),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 15 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(15),
        ),
      ),
    }),
  )
  .output(GetConsolidatedReportOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
