import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenresMovie: t.procedure
    .input(v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })))
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.metadata({ examples: [10751] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Family'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresTv: t.procedure
    .input(v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })))
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.metadata({ examples: [18] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Drama'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
