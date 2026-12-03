import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure
    .output(
      v.partial(
        v.object({ version: v.pipe(v.string(), v.description('The version of Ory Hydra.')) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
