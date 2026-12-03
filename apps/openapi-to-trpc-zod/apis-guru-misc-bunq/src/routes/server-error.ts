import { initTRPC, TRPCError } from '@trpc/server'
import { ServerErrorCreateSchema, ServerErrorSchema } from '../components'

const t = initTRPC.create()

export const serverErrorRouter = t.router({
  postServerError: t.procedure
    .input(ServerErrorSchema)
    .output(ServerErrorCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
