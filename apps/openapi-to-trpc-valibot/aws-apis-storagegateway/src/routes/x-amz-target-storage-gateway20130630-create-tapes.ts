import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTapesInputSchema, CreateTapesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateTapesRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateTapes: t.procedure
    .input(CreateTapesInputSchema)
    .output(CreateTapesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
