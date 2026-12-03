import { initTRPC, TRPCError } from '@trpc/server'
import { InputStringComparisonSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const CompareStringsRouter = t.router({
  postCompareStrings: t.procedure
    .input(InputStringComparisonSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
