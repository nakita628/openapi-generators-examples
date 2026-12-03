import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CheckErrorResponseSchema, CheckResponseSchema } from '../components'

const t = initTRPC.create()

export const checkRouter = t.router({
  postCheckFormat: t.procedure
    .input(v.object({ format: v.picklist(['json', 'xml']) }))
    .output(v.union([CheckResponseSchema, CheckErrorResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
