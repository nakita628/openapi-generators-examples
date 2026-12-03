import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const constantsRouter = t.router({
  getConstantsResource: t.procedure
    .input(v.object({ resource: v.string() }))
    .output(
      v.nullable(
        v.union([
          v.record(v.string(), v.any()),
          v.array(v.union([v.record(v.string(), v.any()), v.pipe(v.number(), v.integer())])),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
