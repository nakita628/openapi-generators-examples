import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const migrateRouter = t.router({
  getMigrateResult: t.procedure
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('Migration status')),
          message: v.pipe(v.string(), v.description('Migration message')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
