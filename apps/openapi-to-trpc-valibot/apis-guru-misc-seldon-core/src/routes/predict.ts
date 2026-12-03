import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const predictRouter = t.router({
  getPredict: t.procedure
    .input(v.object({ json: SeldonMessageSchema }))
    .output(SeldonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredict: t.procedure.output(SeldonMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
