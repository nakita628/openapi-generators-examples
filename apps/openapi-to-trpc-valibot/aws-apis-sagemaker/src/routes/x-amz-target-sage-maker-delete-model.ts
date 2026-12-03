import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelRouter = t.router({
  postXAmzTargetSageMakerDeleteModel: t.procedure.input(DeleteModelInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
