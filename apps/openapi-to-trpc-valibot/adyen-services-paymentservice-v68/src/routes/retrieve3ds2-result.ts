import { initTRPC, TRPCError } from '@trpc/server'
import { ThreeDS2ResultRequestSchema, ThreeDS2ResultResponseSchema } from '../components'

const t = initTRPC.create()

export const retrieve3ds2ResultRouter = t.router({
  postRetrieve3ds2Result: t.procedure
    .input(ThreeDS2ResultRequestSchema)
    .output(ThreeDS2ResultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
