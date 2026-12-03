import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListLFTagsResponseSchema } from '../components'

export const postListLFTags = os
  .route({
    method: 'POST',
    path: '/ListLFTags',
    description: 'Lists LF-tags that the requester has permission to view. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      'ResourceShareType?': type("'FOREIGN' | 'ALL'").describe(
        'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
      ),
    }),
  )
  .output(ListLFTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
