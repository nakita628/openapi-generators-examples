import { initTRPC, TRPCError } from '@trpc/server'
import { CreateConnectionRequestSchema, CreateConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateConnectionRouter = t.router({
  postXAmzTargetAppRunnerCreateConnection: t.procedure
    .input(CreateConnectionRequestSchema)
    .output(CreateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
