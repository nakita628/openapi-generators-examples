import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CuratedListFullSchema, GetCuratedPodcastsResponseSchema } from '../components'

const t = initTRPC.create()

export const curatedPodcastsRouter = t.router({
  getCuratedPodcasts: t.procedure
    .input(z.object({ page: z.int().default(1).exactOptional() }))
    .output(GetCuratedPodcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCuratedPodcastsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['SDFKduyJ47r'] }) }))
    .output(CuratedListFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
