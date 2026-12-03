import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  MultiSearchCollectionParametersSchema,
  MultiSearchParametersSchema,
  MultiSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const multiSearchRouter = t.router({
  postMultiSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiSearchParameters: MultiSearchParametersSchema,
          union: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'When true, merges the search results from each search query into a single ordered set of hits.',
          }),
          remove_duplicates: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
          }),
          searches: Schema.Array(MultiSearchCollectionParametersSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MultiSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
