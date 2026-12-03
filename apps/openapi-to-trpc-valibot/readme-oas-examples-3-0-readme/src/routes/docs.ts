import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocSchemaPostSchema, DocSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSlug: t.procedure
    .input(v.object({ slug: v.string() }))
    .output(DocSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocsSlug: t.procedure
    .input(
      v.object({
        slug: v.string(),
        title: v.optional(v.pipe(v.string(), v.description('Title of the page.'))),
        type: v.optional(
          v.pipe(
            v.picklist(['basic', 'error', 'link']),
            v.description(
              'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
            ),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
            ),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
            ),
          ),
        ),
        hidden: v.optional(v.pipe(v.boolean(), v.description('Visibility of the page.'))),
        order: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The position of the page in your project sidebar.'),
            v.metadata({ examples: [999] }),
          ),
        ),
        parentDoc: v.optional(
          v.pipe(v.string(), v.description("The parent doc's ID, if the page is a subpage.")),
        ),
        error: v.optional(
          v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.description('The error code for docs with the "error" type.'),
              ),
            }),
          ),
        ),
        categorySlug: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
            ),
          ),
        ),
        parentDocSlug: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
            ),
          ),
        ),
      }),
    )
    .output(DocSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocsSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsSlugProduction: t.procedure
    .input(v.object({ slug: v.string() }))
    .output(DocSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocs: t.procedure
    .input(DocSchemaPostSchema)
    .output(DocSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocsSearch: t.procedure.input(v.object({ search: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
