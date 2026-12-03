import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetSMBGuestPasswordInputSchema, SetSMBGuestPasswordOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630SetSMBGuestPasswordRouter = t.router({
  postXAmzTargetStorageGateway20130630SetSMBGuestPassword: t.procedure
    .input(Schema.toStandardSchemaV1(SetSMBGuestPasswordInputSchema))
    .output(Schema.toStandardSchemaV1(SetSMBGuestPasswordOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
