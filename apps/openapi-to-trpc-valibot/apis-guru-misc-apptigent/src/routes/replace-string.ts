import { initTRPC, TRPCError } from '@trpc/server'
import { InputReplaceStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ReplaceStringRouter = t.router({
  postReplaceString: t.procedure
    .input(InputReplaceStringSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
