import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { APIResponseSongSchema } from '../components'

const t = initTRPC.create()

export const songRouter = t.router({
  getSongSearch: t.procedure
    .input(z.object({ query: z.string() }))
    .output(APIResponseSongSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
