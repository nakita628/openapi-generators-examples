import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      hub_id: v.string(),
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
  .output(HubDocumentPagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
