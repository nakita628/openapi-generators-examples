import { initTRPC, TRPCError } from '@trpc/server'
import { InputDateTimeDifferenceSchema, OutputDateDifferenceSchema } from '../components'

const t = initTRPC.create()

export const DateTimeDifferenceRouter = t.router({
  postDateTimeDifference: t.procedure
    .input(InputDateTimeDifferenceSchema)
    .output(OutputDateDifferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
