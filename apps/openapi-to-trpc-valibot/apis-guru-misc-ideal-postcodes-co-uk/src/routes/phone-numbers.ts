import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiKeyParamSchema, PhoneNumberResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbers: t.procedure
    .input(v.object({ api_key: ApiKeyParamSchema, query: v.string() }))
    .output(PhoneNumberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
