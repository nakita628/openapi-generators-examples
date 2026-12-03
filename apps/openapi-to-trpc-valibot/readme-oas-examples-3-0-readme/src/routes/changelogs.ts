import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChangelogSchema } from '../components'

const t = initTRPC.create()

export const changelogsRouter = t.router({
  getChangelogs: t.procedure
    .input(
      v.object({
        perPage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangelogs: t.procedure.input(ChangelogSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChangelogsSlug: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putChangelogsSlug: t.procedure
    .input(
      v.object({
        slug: v.string(),
        title: v.pipe(v.string(), v.description('Title of the changelog.')),
        type: v.optional(
          v.picklist(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']),
          '',
        ),
        body: v.pipe(v.string(), v.description('Body content of the changelog.')),
        hidden: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Visibility of the changelog.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChangelogsSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
