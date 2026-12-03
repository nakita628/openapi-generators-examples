import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LFTagSchema, SearchTablesByLFTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const SearchTablesByLFTagsRouter = t.router({
  postSearchTablesByLFTags: t.procedure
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
        Expression: z
          .array(LFTagSchema)
          .meta({
            description:
              'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
          }),
      }),
    )
    .output(SearchTablesByLFTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
