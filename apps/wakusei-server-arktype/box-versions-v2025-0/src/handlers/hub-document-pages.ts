import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      hub_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(HubDocumentPagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
