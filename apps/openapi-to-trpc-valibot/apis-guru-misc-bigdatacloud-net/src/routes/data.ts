import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataIpGeolocationFull: t.procedure
    .input(
      v.partial(
        v.object({
          ip: v.pipe(v.string(), v.metadata({ examples: ['193.114.112.122'] })),
          localityLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
          key: v.pipe(v.string(), v.metadata({ examples: ['{{API KEY}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataIpGeolocationWithConfidence: t.procedure
    .input(
      v.partial(
        v.object({
          ip: v.pipe(v.string(), v.metadata({ examples: ['193.114.112.122'] })),
          localityLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
          key: v.pipe(v.string(), v.metadata({ examples: ['{{API KEY}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
