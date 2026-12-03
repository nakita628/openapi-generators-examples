import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const transformOutputRouter = t.router({
  getTransformOutput: t.procedure
    .input(z.object({ json: SeldonMessageSchema }))
    .output(SeldonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformOutput: t.procedure.output(SeldonMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
