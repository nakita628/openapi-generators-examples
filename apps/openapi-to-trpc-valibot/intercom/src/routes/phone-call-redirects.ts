import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePhoneSwitchRequestSchema, PhoneSwitchSchema } from '../components'

const t = initTRPC.create()

export const phoneCallRedirectsRouter = t.router({
  postPhoneCallRedirects: t.procedure
    .input(CreatePhoneSwitchRequestSchema)
    .output(PhoneSwitchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
