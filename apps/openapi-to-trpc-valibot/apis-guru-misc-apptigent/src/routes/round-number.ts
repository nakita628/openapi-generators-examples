import { initTRPC, TRPCError } from '@trpc/server'
import { InputCalculateNumberSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const RoundNumberRouter = t.router({
  postRoundNumber: t.procedure
    .input(InputCalculateNumberSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
