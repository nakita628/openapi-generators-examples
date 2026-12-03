import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomPageSchema } from '../components'

const t = initTRPC.create()

export const custompagesRouter = t.router({
  getCustompages: t.procedure
    .input(
      v.object({
        perPage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustompages: t.procedure.input(CustomPageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustompagesSlug: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCustompagesSlug: t.procedure
    .input(
      v.object({
        slug: v.string(),
        title: v.pipe(v.string(), v.description('Title of the custom page.')),
        body: v.optional(
          v.pipe(v.string(), v.description('Body formatted in Markdown (displayed by default).')),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
            ),
          ),
        ),
        htmlmode: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '**true** if `html` should be displayed, **false** if `body` should be displayed.',
          ),
        ),
        hidden: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Visibility of the custom page.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustompagesSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
