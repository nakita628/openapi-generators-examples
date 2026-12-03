import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PhoneValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneValidateRouter = t.router({
  getPhoneValidate: t.procedure
    .input(
      v.object({
        number: v.string(),
        'country-code': v.optional(v.string()),
        ip: v.optional(v.string()),
      }),
    )
    .output(PhoneValidateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
