import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
            english_name: v.pipe(
              v.string(),
              v.metadata({ examples: ['United States of America'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
