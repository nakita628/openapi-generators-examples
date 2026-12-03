import { initTRPC, TRPCError } from '@trpc/server'
import { InputNumberRangeSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const RandomNumberRouter = t.router({
  postRandomNumber: t.procedure
    .input(InputNumberRangeSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
