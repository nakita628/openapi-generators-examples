import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const docsRouter = t.router({
  postDocs: t.procedure.input(DocSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocsSearch: t.procedure.input(z.object({ search: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDocsSlug: t.procedure
    .input(
      z.object({
        slug: z.string(),
        body: z
          .string()
          .meta({
            description:
              'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
          })
          .exactOptional(),
        category: z
          .string()
          .meta({
            description:
              'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
          }),
        hidden: z
          .boolean()
          .default(true)
          .meta({ description: 'Visibility of the page' })
          .exactOptional(),
        parentDoc: z
          .string()
          .meta({
            description:
              'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the page' }),
        type: z
          .enum(['basic', 'error', 'link'])
          .meta({
            description:
              'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocsSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
