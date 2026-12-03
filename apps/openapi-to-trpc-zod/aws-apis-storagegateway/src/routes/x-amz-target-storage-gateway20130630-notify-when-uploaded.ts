import { initTRPC, TRPCError } from '@trpc/server'
import { NotifyWhenUploadedInputSchema, NotifyWhenUploadedOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630NotifyWhenUploadedRouter = t.router({
  postXAmzTargetStorageGateway20130630NotifyWhenUploaded: t.procedure
    .input(NotifyWhenUploadedInputSchema)
    .output(NotifyWhenUploadedOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
