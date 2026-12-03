import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSpaceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteSpaceRouter = t.router({
  postXAmzTargetSageMakerDeleteSpace: t.procedure.input(DeleteSpaceRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
