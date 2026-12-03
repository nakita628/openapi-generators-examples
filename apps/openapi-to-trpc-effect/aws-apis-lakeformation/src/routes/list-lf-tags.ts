import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListLFTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListLFTagsRouter = t.router({
  postListLFTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          CatalogId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            }),
          ),
          ResourceShareType: Schema.optionalKey(
            Schema.Literals(['FOREIGN', 'ALL']).annotate({
              description:
                'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLFTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
