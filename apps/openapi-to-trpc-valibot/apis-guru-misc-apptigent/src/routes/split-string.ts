import { initTRPC, TRPCError } from '@trpc/server'
import { InputSplitStringSchema, OutputStringArraySchema } from '../components'

const t = initTRPC.create()

export const SplitStringRouter = t.router({
  postSplitString: t.procedure
    .input(InputSplitStringSchema)
    .output(OutputStringArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
