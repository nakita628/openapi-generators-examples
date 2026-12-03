import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      Format: type("'PDF' | 'JSON'"),
      'IncludeSharedResources?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 15'),
    }),
  )
  .output(GetConsolidatedReportOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
