import { initTRPC, TRPCError } from '@trpc/server'
import { InputCalculateNumbersSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculateNthRootRouter = t.router({
  postCalculateNthRoot: t.procedure
    .input(InputCalculateNumbersSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
