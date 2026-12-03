import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocSchemaPostSchema, DocSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(DocSchemaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocsSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String,
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the page.' })),
          type: Schema.optionalKey(
            Schema.Literals(['basic', 'error', 'link']).annotate({
              description:
                'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
            }),
          ),
          category: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Visibility of the page.' }),
          ),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The position of the page in your project sidebar.',
              jsonSchemaExamples: [999],
            }),
          ),
          parentDoc: Schema.optionalKey(
            Schema.String.annotate({
              description: "The parent doc's ID, if the page is a subpage.",
            }),
          ),
          error: Schema.optionalKey(
            Schema.Struct({
              code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The error code for docs with the "error" type.',
                }),
              ),
            }),
          ),
          categorySlug: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
            }),
          ),
          parentDocSlug: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocsSlugProduction: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(DocSchemaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocs: t.procedure
    .input(Schema.toStandardSchemaV1(DocSchemaPostSchema))
    .output(Schema.toStandardSchemaV1(DocSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
