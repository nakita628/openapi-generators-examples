import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetConsolidatedReportOutputSchema } from '../components'

const t = initTRPC.create()

export const consolidatedReportFormatRouter = t.router({
  getConsolidatedReportFormat: t.procedure
    .input(
      v.object({
        Format: v.picklist(['PDF', 'JSON']),
        IncludeSharedResources: v.optional(v.boolean()),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(15))),
      }),
    )
    .output(GetConsolidatedReportOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
