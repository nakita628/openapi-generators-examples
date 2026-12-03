import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListLFTagsResponseSchema } from '../components'

export const postListLFTags = os
  .route({
    method: 'POST',
    path: '/ListLFTags',
    description: 'Lists LF-tags that the requester has permission to view. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ),
      ResourceShareType: v.optional(
        v.pipe(
          v.picklist(['FOREIGN', 'ALL']),
          v.description(
            'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
          ),
        ),
      ),
    }),
  )
  .output(ListLFTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
