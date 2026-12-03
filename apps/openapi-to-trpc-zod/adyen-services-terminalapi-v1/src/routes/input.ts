import { initTRPC, TRPCError } from '@trpc/server'
import { InputRequestSchema, InputResponseSchema } from '../components'

const t = initTRPC.create()

export const inputRouter = t.router({
  postInput: t.procedure
    .input(InputRequestSchema)
    .output(InputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
