import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveBgJsonResponseSchema, RemoveBgJsonSchema } from '../components'

const t = initTRPC.create()

export const removebgRouter = t.router({
  postRemovebg: t.procedure
    .input(RemoveBgJsonSchema)
    .output(RemoveBgJsonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
