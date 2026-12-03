import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const docsRouter = t.router({
  postDocs: t.procedure.input(DocSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocsSearch: t.procedure.input(v.object({ search: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsSlug: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDocsSlug: t.procedure
    .input(
      v.object({
        slug: v.string(),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
            ),
          ),
        ),
        category: v.pipe(
          v.string(),
          v.description(
            'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
          ),
        ),
        hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the page')),
        parentDoc: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
            ),
          ),
        ),
        title: v.pipe(v.string(), v.description('Title of the page')),
        type: v.optional(
          v.pipe(
            v.picklist(['basic', 'error', 'link']),
            v.description(
              'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocsSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
