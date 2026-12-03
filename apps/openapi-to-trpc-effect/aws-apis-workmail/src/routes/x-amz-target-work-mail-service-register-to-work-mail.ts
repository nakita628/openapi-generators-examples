import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterToWorkMailRequestSchema, RegisterToWorkMailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceRegisterToWorkMailRouter = t.router({
  postXAmzTargetWorkMailServiceRegisterToWorkMail: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterToWorkMailRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterToWorkMailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
