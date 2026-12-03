import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MultiSearchCollectionParametersSchema,
  MultiSearchParametersSchema,
  MultiSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const multiSearchRouter = t.router({
  postMultiSearch: t.procedure
    .input(
      z.object({
        multiSearchParameters: MultiSearchParametersSchema,
        union: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, merges the search results from each search query into a single ordered set of hits.',
          })
          .exactOptional(),
        remove_duplicates: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
          })
          .exactOptional(),
        searches: z.array(MultiSearchCollectionParametersSchema),
      }),
    )
    .output(MultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
