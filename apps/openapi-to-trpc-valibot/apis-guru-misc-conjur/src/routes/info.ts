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
              configured: v.array(v.string()),
              enabled: v.array(v.string()),
              installed: v.array(v.string()),
            }),
          ),
          configuration: v.object({}),
          container: v.string(),
          release: v.string(),
          role: v.string(),
          services: v.object({}),
          version: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
