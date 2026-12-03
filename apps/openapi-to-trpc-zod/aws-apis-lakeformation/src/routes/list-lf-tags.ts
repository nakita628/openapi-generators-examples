import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListLFTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListLFTagsRouter = t.router({
  postListLFTags: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          })
          .exactOptional(),
        ResourceShareType: z
          .enum(['FOREIGN', 'ALL'])
          .meta({
            description:
              'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
          })
          .exactOptional(),
      }),
    )
    .output(ListLFTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
