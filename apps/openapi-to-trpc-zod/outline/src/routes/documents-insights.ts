import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentInsightSchema } from '../components'

const t = initTRPC.create()

export const documentsInsightsRouter = t.router({
  postDocumentsInsights: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the document.' }),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Start of the insights window (inclusive). Defaults to 30 days ago.',
          })
          .exactOptional(),
        endDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End of the insights window (inclusive). Defaults to today.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(DocumentInsightSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
