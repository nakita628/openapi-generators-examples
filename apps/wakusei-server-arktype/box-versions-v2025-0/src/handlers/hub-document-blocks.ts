import { os } from '@orpc/server'
import { type } from 'arktype'
import { HubDocumentBlocksSchema } from '../components'

export const getHubDocumentBlocks = os
  .route({
    method: 'GET',
    path: '/hub_document_blocks',
    tags: ['Box Hub Document'],
    summary: 'List Hub Document blocks for page',
    description:
      'Retrieves a sorted list of all Hub Document Blocks on a specified page in the hub document, excluding items.\nBlocks are hierarchically organized by their `parent_id`.\nBlocks are sorted in order based on user specification in the user interface.\nThe response will only include content blocks that belong to the specified page. This will not include sub pages or sub page content blocks.',
    successDescription:
      'Returns a Hub Document Blocks response whose `entries` array contains all content blocks of the specified page, except for items.\nTo retrieve items, use the `GET /hub_items` endpoint.',
  })
  .input(
    type({
      hub_id: type('string'),
      page_id: type('string'),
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
  .output(HubDocumentBlocksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
