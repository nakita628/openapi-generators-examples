import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomPageSchema } from '../components'

const t = initTRPC.create()

export const custompagesRouter = t.router({
  getCustompages: t.procedure
    .input(
      z.object({
        perPage: z.int().min(1).max(100).default(10).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustompages: t.procedure.input(CustomPageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustompagesSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCustompagesSlug: t.procedure
    .input(
      z.object({
        slug: z.string(),
        title: z.string().meta({ description: 'Title of the custom page.' }),
        body: z
          .string()
          .meta({ description: 'Body formatted in Markdown (displayed by default).' })
          .exactOptional(),
        html: z
          .string()
          .meta({
            description:
              'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
          })
          .exactOptional(),
        htmlmode: z
          .boolean()
          .default(false)
          .meta({
            description:
              '**true** if `html` should be displayed, **false** if `body` should be displayed.',
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .default(true)
          .meta({ description: 'Visibility of the custom page.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustompagesSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
