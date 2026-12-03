import { initTRPC, TRPCError } from '@trpc/server'
import { LocationUpdateContentSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const locationRouter = t.router({
  postLocation: t.procedure
    .input(LocationUpdateContentSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
