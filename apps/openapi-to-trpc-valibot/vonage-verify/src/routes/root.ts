import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postFormat: t.procedure
    .input(v.object({ format: v.picklist(['json', 'xml']) }))
    .output(v.union([RequestResponseSchema, RequestErrorResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
