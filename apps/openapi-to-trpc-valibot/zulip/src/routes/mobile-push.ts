import { initTRPC, TRPCError } from '@trpc/server'
import { JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const mobilePushRouter = t.router({
  postMobilePushTestNotification: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMobilePushE2eeTestNotification: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMobilePushRegister: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
