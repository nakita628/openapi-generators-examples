import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateChapCredentialsInputSchema, UpdateChapCredentialsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateChapCredentialsRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateChapCredentials: t.procedure
    .input(UpdateChapCredentialsInputSchema)
    .output(UpdateChapCredentialsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
