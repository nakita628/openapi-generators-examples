import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetConsolidatedReportOutputSchema } from '../components'

const t = initTRPC.create()

export const consolidatedReportFormatRouter = t.router({
  getConsolidatedReportFormat: t.procedure
    .input(
      z.object({
        Format: z.enum(['PDF', 'JSON']),
        IncludeSharedResources: z.boolean().exactOptional(),
        NextToken: z
          .string()
          .meta({ description: 'The token to use to retrieve the next set of results.' })
          .exactOptional(),
        MaxResults: z.int().min(1).max(15).exactOptional(),
      }),
    )
    .output(GetConsolidatedReportOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
