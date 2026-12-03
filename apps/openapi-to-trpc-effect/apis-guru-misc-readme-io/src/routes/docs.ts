import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const docsRouter = t.router({
  postDocs: t.procedure.input(Schema.toStandardSchemaV1(DocSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocsSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String,
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
            }),
          ),
          category: Schema.String.annotate({
            description:
              'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
          }),
          hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Visibility of the page',
          }),
          parentDoc: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
            }),
          ),
          title: Schema.String.annotate({ description: 'Title of the page' }),
          type: Schema.optionalKey(
            Schema.Literals(['basic', 'error', 'link']).annotate({
              description:
                'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
