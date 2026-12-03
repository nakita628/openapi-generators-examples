import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const errorsRouter = t.router({
  getErrors: t.procedure
    .input(
      v.partial(
        v.object({
          pagesize: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          filter: v.string(),
          callback: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getErrorsId: t.procedure.input(v.object({ id: v.pipe(v.number(), v.integer()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
