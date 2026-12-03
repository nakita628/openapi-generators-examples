import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ValidationSingle: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        email: v.string(),
        key: v.string(),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
