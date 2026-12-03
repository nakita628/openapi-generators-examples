import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
            english_name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
