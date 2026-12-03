import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteChapCredentialsInputSchema, DeleteChapCredentialsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteChapCredentialsRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteChapCredentials: t.procedure
    .input(DeleteChapCredentialsInputSchema)
    .output(DeleteChapCredentialsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
