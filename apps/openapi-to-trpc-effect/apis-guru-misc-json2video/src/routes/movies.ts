import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MovieSchema } from '../components'

const t = initTRPC.create()

export const moviesRouter = t.router({
  getMovies: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMovies: t.procedure.input(Schema.toStandardSchemaV1(MovieSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
