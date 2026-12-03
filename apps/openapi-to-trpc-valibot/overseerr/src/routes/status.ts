import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure
    .output(
      v.partial(
        v.object({
          version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
          commitTag: v.string(),
          updateAvailable: v.boolean(),
          commitsBehind: v.number(),
          restartRequired: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusAppdata: t.procedure
    .output(
      v.partial(
        v.object({
          appData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          appDataPath: v.pipe(v.string(), v.metadata({ examples: ['/app/config'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
