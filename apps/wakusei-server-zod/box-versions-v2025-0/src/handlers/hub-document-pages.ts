import { os } from '@orpc/server'
import * as z from 'zod'
import { HubDocumentPagesSchema } from '../components'

export const getHubDocumentPages = os
  .route({
    method: 'GET',
    path: '/hub_document_pages',
    tags: ['Box Hub Document'],
    summary: 'List Hub Document Pages',
    description:
      'Retrieves a list of Hub Document Pages for the specified hub.\nIncludes both root-level pages and sub pages.',
    successDescription:
      'Returns a Hub Document Pages response whose `entries` array contains root-level pages and sub pages. Includes pagination when more results are available.',
  })
  .input(
    z.object({
      hub_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(HubDocumentPagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
