import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PhoneValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneValidateRouter = t.router({
  getPhoneValidate: t.procedure
    .input(
      z.object({
        number: z.string(),
        'country-code': z.string().exactOptional(),
        ip: z.string().exactOptional(),
      }),
    )
    .output(PhoneValidateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
