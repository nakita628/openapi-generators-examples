import { initTRPC, TRPCError } from '@trpc/server'
import { InputStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const URLEncodeRouter = t.router({
  postURLEncode: t.procedure
    .input(InputStringSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
