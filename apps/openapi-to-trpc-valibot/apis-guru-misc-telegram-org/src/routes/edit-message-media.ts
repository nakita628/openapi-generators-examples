import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageMediaRouter = t.router({
  postEditMessageMedia: t.procedure
    .output(
      v.object({
        ok: v.optional(v.boolean(), true),
        result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
