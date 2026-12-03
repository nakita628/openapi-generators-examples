import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPlaybackKeyPairsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListPlaybackKeyPairsRouter = t.router({
  postListPlaybackKeyPairs: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListPlaybackKeyPairsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
