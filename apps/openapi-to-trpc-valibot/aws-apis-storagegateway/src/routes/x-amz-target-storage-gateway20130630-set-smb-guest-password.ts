import { initTRPC, TRPCError } from '@trpc/server'
import { SetSMBGuestPasswordInputSchema, SetSMBGuestPasswordOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630SetSMBGuestPasswordRouter = t.router({
  postXAmzTargetStorageGateway20130630SetSMBGuestPassword: t.procedure
    .input(SetSMBGuestPasswordInputSchema)
    .output(SetSMBGuestPasswordOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
