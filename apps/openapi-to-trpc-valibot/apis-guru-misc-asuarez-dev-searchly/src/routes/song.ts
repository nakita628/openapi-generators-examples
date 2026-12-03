import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { APIResponseSongSchema } from '../components'

const t = initTRPC.create()

export const songRouter = t.router({
  getSongSearch: t.procedure
    .input(v.object({ query: v.string() }))
    .output(APIResponseSongSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
