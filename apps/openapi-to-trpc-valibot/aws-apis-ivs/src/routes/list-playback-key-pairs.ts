import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPlaybackKeyPairsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListPlaybackKeyPairsRouter = t.router({
  postListPlaybackKeyPairs: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListPlaybackKeyPairsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
