import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentInsightSchema } from '../components'

export const postDocumentsInsights = os
  .route({
    method: 'POST',
    path: '/documents.insights',
    tags: ['Documents'],
    summary: 'Retrieve insights for a document',
    description:
      'Retrieve a chronologically sorted array of activity rollups (views, comments, reactions, revisions, editors) for a document. Recent activity is returned as daily rollups, while older activity is aggregated into weekly rollups. Insights must be enabled on the document. Defaults to the last 30 days when no date range is provided.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the document.' }),
      startDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Start of the insights window (inclusive). Defaults to 30 days ago.' })
        .exactOptional(),
      endDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'End of the insights window (inclusive). Defaults to today.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(DocumentInsightSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
