import { initTRPC, TRPCError } from '@trpc/server'
import { InputCalculateMinMaxSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculateMinMaxRouter = t.router({
  postCalculateMinMax: t.procedure
    .input(InputCalculateMinMaxSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
