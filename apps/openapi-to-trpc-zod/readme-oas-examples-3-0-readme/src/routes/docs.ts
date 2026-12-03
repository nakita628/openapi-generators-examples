import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocSchemaPostSchema, DocSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSlug: t.procedure
    .input(z.object({ slug: z.string() }))
    .output(DocSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocsSlug: t.procedure
    .input(
      z.object({
        slug: z.string(),
        title: z.string().meta({ description: 'Title of the page.' }).exactOptional(),
        type: z
          .enum(['basic', 'error', 'link'])
          .meta({
            description:
              'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
          })
          .exactOptional(),
        body: z
          .string()
          .meta({
            description:
              'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
          })
          .exactOptional(),
        category: z
          .string()
          .meta({
            description:
              'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
          })
          .exactOptional(),
        hidden: z.boolean().meta({ description: 'Visibility of the page.' }).exactOptional(),
        order: z
          .int()
          .meta({
            description: 'The position of the page in your project sidebar.',
            examples: [999],
          })
          .exactOptional(),
        parentDoc: z
          .string()
          .meta({ description: "The parent doc's ID, if the page is a subpage." })
          .exactOptional(),
        error: z
          .object({
            code: z
              .string()
              .meta({ description: 'The error code for docs with the "error" type.' })
              .exactOptional(),
          })
          .exactOptional(),
        categorySlug: z
          .string()
          .meta({
            description:
              'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
          })
          .exactOptional(),
        parentDocSlug: z
          .string()
          .meta({
            description:
              'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
          })
          .exactOptional(),
      }),
    )
    .output(DocSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocsSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsSlugProduction: t.procedure
    .input(z.object({ slug: z.string() }))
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
  postDocsSearch: t.procedure.input(z.object({ search: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
