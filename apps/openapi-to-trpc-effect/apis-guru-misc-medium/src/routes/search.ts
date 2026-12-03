import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchArticlesQueryQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          articles: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['6556feb21311'] })),
          ),
          search_query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchListsQueryQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['artificial intelligence'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lists: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a8266c175cda'] })),
          ),
          search_query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['artificial intelligence'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPublicationsQueryQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['mental health'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publications: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['8d6b8a439e32'] })),
          ),
          search_query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['mental health'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTagsQueryQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search_query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['blockchain-technology'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchUsersQueryQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['data engineer'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search_query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data engineer'] }),
          ),
          users: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
