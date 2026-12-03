import { initTRPC, TRPCError } from '@trpc/server'
import { CancelArchivalInputSchema, CancelArchivalOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CancelArchivalRouter = t.router({
  postXAmzTargetStorageGateway20130630CancelArchival: t.procedure
    .input(CancelArchivalInputSchema)
    .output(CancelArchivalOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
