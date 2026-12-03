import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getstateabbreviationRouter = t.router({
  getGetstateabbreviation: t.procedure
    .input(v.object({ license: v.string(), state: v.string() }))
    .output(
      v.partial(
        v.object({
          Abbreviation: v.string(),
          Code: v.string(),
          Credits: v.string(),
          State: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
