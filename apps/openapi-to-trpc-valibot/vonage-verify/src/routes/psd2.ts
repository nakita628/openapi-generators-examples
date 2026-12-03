import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../components'

const t = initTRPC.create()

export const psd2Router = t.router({
  postPsd2Format: t.procedure
    .input(v.object({ format: v.picklist(['json', 'xml']) }))
    .output(v.union([RequestResponseSchema, RequestErrorResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
