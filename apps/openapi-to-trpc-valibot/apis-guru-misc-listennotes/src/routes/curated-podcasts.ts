import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CuratedListFullSchema, GetCuratedPodcastsResponseSchema } from '../components'

const t = initTRPC.create()

export const curatedPodcastsRouter = t.router({
  getCuratedPodcasts: t.procedure
    .input(v.object({ page: v.optional(v.pipe(v.number(), v.integer()), 1) }))
    .output(GetCuratedPodcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCuratedPodcastsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['SDFKduyJ47r'] })) }))
    .output(CuratedListFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
