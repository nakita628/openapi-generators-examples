import { initTRPC, TRPCError } from '@trpc/server'
import { InputJoinStringsSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const JoinStringsRouter = t.router({
  postJoinStrings: t.procedure
    .input(InputJoinStringsSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
