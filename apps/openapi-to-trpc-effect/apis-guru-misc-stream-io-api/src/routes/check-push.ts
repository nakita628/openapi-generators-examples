import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckPushRequestSchema, CheckPushResponseSchema } from '../components'

const t = initTRPC.create()

export const checkPushRouter = t.router({
  postCheckPush: t.procedure
    .input(Schema.toStandardSchemaV1(CheckPushRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckPushResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
