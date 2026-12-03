import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SnsMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const snsRouter = t.router({
  getSns: t.procedure
    .input(v.partial(v.object({ message: v.string(), base64_message: v.string() })))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSns: t.procedure
    .input(SnsMessageRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
