import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthCheck: t.procedure
    .output(
      v.partial(
        v.object({
          allGood: v.pipe(
            v.nullable(v.boolean()),
            v.description('**indicator**: `true` signifies health'),
          ),
          capiOk: v.pipe(
            v.nullable(v.boolean()),
            v.description('**indicator**: `true` signifies health'),
          ),
          dbOk: v.pipe(
            v.nullable(v.boolean()),
            v.description('**indicator**: `true` signifies health'),
          ),
          memcachedOk: v.pipe(
            v.nullable(v.boolean()),
            v.description('**indicator**: `true` signifies health'),
          ),
          message: v.pipe(
            v.nullable(v.string()),
            v.description(
              '**natural-language description** of any issues regarding the health of the API',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
