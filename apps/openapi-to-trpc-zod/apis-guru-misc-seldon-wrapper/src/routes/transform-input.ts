import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const transformInputRouter = t.router({
  getTransformInput: t.procedure
    .input(z.object({ json: SeldonMessageSchema }))
    .output(SeldonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformInput: t.procedure.output(SeldonMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
