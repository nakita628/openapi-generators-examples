import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const uuidRouter = t.router({
  getUuid: t.procedure
    .input(v.partial(v.object({ count: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUuid: t.procedure.input(v.object({ uuidstr: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUuidVersionVersion: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer())),
        version: v.pipe(v.number(), v.integer()),
        type: v.optional(v.string()),
        text: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
