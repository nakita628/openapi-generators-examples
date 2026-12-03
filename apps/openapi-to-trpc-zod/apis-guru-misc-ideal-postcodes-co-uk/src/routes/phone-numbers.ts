import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeyParamSchema, PhoneNumberResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbers: t.procedure
    .input(z.object({ api_key: ApiKeyParamSchema, query: z.string() }))
    .output(PhoneNumberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
