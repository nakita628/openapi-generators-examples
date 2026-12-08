import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      v.partial(
        v.object({
          authenticators: v.partial(
            v.object({
              installed: v.array(v.string()),
              configured: v.array(v.string()),
              enabled: v.array(v.string()),
            }),
          ),
          configuration: v.object({}),
          role: v.string(),
          container: v.string(),
          release: v.string(),
          version: v.string(),
          services: v.object({}),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
