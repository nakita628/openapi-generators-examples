import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendActivationCodeRequestSchema, SendActivationCodeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsSendActivationCodeRouter = t.router({
  postXAmzTargetSSMContactsSendActivationCode: t.procedure
    .input(Schema.toStandardSchemaV1(SendActivationCodeRequestSchema))
    .output(Schema.toStandardSchemaV1(SendActivationCodeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
