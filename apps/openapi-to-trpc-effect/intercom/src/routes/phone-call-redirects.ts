import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePhoneSwitchRequestSchema, PhoneSwitchSchema } from '../components'

const t = initTRPC.create()

export const phoneCallRedirectsRouter = t.router({
  postPhoneCallRedirects: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePhoneSwitchRequestSchema))
    .output(Schema.toStandardSchemaV1(PhoneSwitchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
