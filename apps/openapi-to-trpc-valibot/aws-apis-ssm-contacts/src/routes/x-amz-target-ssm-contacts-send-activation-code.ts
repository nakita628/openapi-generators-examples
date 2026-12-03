import { initTRPC, TRPCError } from '@trpc/server'
import { SendActivationCodeRequestSchema, SendActivationCodeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsSendActivationCodeRouter = t.router({
  postXAmzTargetSSMContactsSendActivationCode: t.procedure
    .input(SendActivationCodeRequestSchema)
    .output(SendActivationCodeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
