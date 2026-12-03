import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const base64Router = t.router({
  getBase64Value: t.procedure
    .input(v.object({ value: v.optional(v.string(), 'SFRUUEJJTiBpcyBhd2Vzb21l') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
