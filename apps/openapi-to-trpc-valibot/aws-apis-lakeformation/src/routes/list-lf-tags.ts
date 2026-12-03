import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListLFTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListLFTagsRouter = t.router({
  postListLFTags: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CatalogId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
          ResourceShareType: v.pipe(
            v.picklist(['FOREIGN', 'ALL']),
            v.description(
              'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
            ),
          ),
        }),
      ),
    )
    .output(ListLFTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
