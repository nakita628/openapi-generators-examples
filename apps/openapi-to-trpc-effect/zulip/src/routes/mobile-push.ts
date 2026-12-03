import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const mobilePushRouter = t.router({
  postMobilePushTestNotification: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMobilePushE2eeTestNotification: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMobilePushRegister: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
