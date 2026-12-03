import { initTRPC, TRPCError } from '@trpc/server'
import { MovieSchema } from '../components'

const t = initTRPC.create()

export const moviesRouter = t.router({
  getMovies: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMovies: t.procedure.input(MovieSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
