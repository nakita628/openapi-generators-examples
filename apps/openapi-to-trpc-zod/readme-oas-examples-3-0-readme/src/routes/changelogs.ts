import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChangelogSchema } from '../components'

const t = initTRPC.create()

export const changelogsRouter = t.router({
  getChangelogs: t.procedure
    .input(
      z.object({
        perPage: z.int().min(1).max(100).default(10).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangelogs: t.procedure.input(ChangelogSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChangelogsSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putChangelogsSlug: t.procedure
    .input(
      z.object({
        slug: z.string(),
        title: z.string().meta({ description: 'Title of the changelog.' }),
        type: z
          .enum(['', 'added', 'fixed', 'improved', 'deprecated', 'removed'])
          .default('')
          .exactOptional(),
        body: z.string().meta({ description: 'Body content of the changelog.' }),
        hidden: z
          .boolean()
          .default(true)
          .meta({ description: 'Visibility of the changelog.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChangelogsSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
