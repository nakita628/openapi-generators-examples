import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteHumanTaskUiRequestSchema, DeleteHumanTaskUiResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteHumanTaskUiRouter = t.router({
  postXAmzTargetSageMakerDeleteHumanTaskUi: t.procedure
    .input(DeleteHumanTaskUiRequestSchema)
    .output(DeleteHumanTaskUiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
