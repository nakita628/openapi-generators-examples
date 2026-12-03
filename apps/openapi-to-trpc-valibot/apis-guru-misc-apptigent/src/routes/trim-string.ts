import { initTRPC, TRPCError } from '@trpc/server'
import { InputTrimStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const TrimStringRouter = t.router({
  postTrimString: t.procedure
    .input(InputTrimStringSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
